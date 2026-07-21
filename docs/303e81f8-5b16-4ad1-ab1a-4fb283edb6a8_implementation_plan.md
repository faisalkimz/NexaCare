# Full Auth Implementation Plan

## Summary

Wire up **real authentication** end-to-end across three parts of the stack:

| Part | Tech | What changes |
|---|---|---|
| **Mobile app** (React Native / Expo) | Supabase Auth | Login, Signup, OTP verify, role-based routing |
| **Admin Dashboard** (React / Vite) | Express API + Supabase | Login locked to `admin@admin.com`, create chef accounts |
| **Express backend** | Node / Express | Admin-only endpoints: create chef, list chefs/users |

Auth flow uses **email + 6-digit OTP** (Supabase Magic Link / OTP) — no passwords for mobile users. Admin dashboard uses email + password via Express.

---

## Architecture

```
Mobile App (Expo)           Admin Dashboard (React)
      │                              │
      │  Supabase Auth (OTP)         │  Express API (JWT)
      │                              │
      └──────────► Supabase DB ◄─────┘
                        ▲
                        │
                   Express API
              (admin-only ops, chef creation)
```

---

## Stack Roles

- **Supabase Auth** — OTP email codes for mobile users (sign up + sign in)
- **Supabase DB** — `profiles` table with `role` column (`customer` | `chef` | `admin`)
- **Express** — Admin-only API: sign-in validation, create chef accounts (uses Supabase **service_role** key to bypass RLS), list all users/chefs
- **Admin Dashboard** — Hits Express API, locked to `admin@admin.com`

---

## What We're Building

### 1. Express Backend (`/backend`)

New folder `backend/` at project root with:

#### `backend/index.js` — Main server
- `POST /api/admin/login` — Validates email=`admin@admin.com` + password against env var, returns JWT
- `POST /api/admin/chefs` — Creates chef account via Supabase Admin API (service_role), sets profile role to `chef`
- `GET /api/admin/chefs` — Lists all chefs from `profiles` table
- `GET /api/admin/users` — Lists all customers
- Auth middleware to protect admin routes using JWT

#### `backend/package.json` — express, cors, jsonwebtoken, @supabase/supabase-js, dotenv
#### `backend/.env` — SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASSWORD, JWT_SECRET

---

### 2. Mobile App — Auth Wired to Supabase

#### [MODIFY] `src/store/authStore.js`
Add `initialize()` to restore session from Supabase on app start, add `loading` state.

#### [MODIFY] `src/services/supabase.js`
Already set up — no change needed.

#### [NEW] `src/services/authService.js`
- `signUpWithOTP(email, name)` — calls `supabase.auth.signInWithOtp()`
- `signInWithOTP(email)` — calls `supabase.auth.signInWithOtp()`
- `verifyOTP(email, token)` — calls `supabase.auth.verifyOtp()`
- `signOut()` — calls `supabase.auth.signOut()`
- `getProfile(userId)` — fetches profile from `profiles` table
- `updateProfile(userId, data)` — updates profile

#### [MODIFY] `app/_layout.js`
Add `useEffect` to call `supabase.auth.onAuthStateChange` and sync to authStore. Show loading spinner while initializing.

#### [MODIFY] `app/(auth)/signup.js`
Wire up: calls `signUpWithOTP` → navigates to verification with email param.

#### [MODIFY] `app/(auth)/login.js`
Wire up: calls `signInWithOTP` → navigates to verification with email param. Remove fake login.

#### [MODIFY] `app/(auth)/verification.js`
Wire up: gets email from route params, calls `verifyOTP`, fetches profile to determine role, then routes to `/(tabs)` or `/(chef)`.

#### [MODIFY] `app/(auth)/forgot-password.js`
Wire up: calls `signInWithOTP` (same flow — OTP is the reset mechanism too).

#### [MODIFY] `app/index.js`
Add loading state check so it doesn't redirect before session is restored.

---

### 3. Admin Dashboard — Wired to Express

#### [MODIFY] `admin-dashboard/src/pages/Login.jsx`
- Change accepted account to `admin@admin.com` only
- Hit `POST /api/admin/login` via fetch instead of hardcoded credentials
- Store JWT token in state / localStorage

#### [NEW] `admin-dashboard/src/services/api.js`
- `adminLogin(email, password)` — POST /api/admin/login
- `getChefs()` — GET /api/admin/chefs (with JWT header)
- `createChef(data)` — POST /api/admin/chefs (with JWT header)
- `updateChefStatus(id, status)` — PATCH /api/admin/chefs/:id
- `getUsers()` — GET /api/admin/users

#### [MODIFY] `admin-dashboard/src/App.jsx`
- Store JWT token alongside admin user
- Pass token down to pages via context or props
- Fix logout to clear token

#### [MODIFY] `admin-dashboard/src/pages/Chefs.jsx`
- Replace mock `initialChefs` with real API call to Express
- `handleAddChef` → calls `createChef()` API (creates real Supabase account for chef)
- Show loading states and error toasts

#### [MODIFY] `admin-dashboard/src/pages/Users.jsx`
- Replace mock data with real API call to Express `GET /api/admin/users`

---

## Supabase DB — Admin Setup

The `admin@admin.com` account needs to exist in Supabase with role `admin`. We'll create a SQL snippet to insert it or the Express login endpoint will handle it with env credentials (no Supabase account needed for admin dashboard login — it's purely Express JWT).

---

## Open Questions

> [!IMPORTANT]
> **Do you have the Supabase Service Role Key?** This is needed by Express to create chef accounts bypassing RLS. It's different from the anon key already in `.env`. You can get it from your Supabase project → Settings → API → `service_role` key.

> [!IMPORTANT]  
> **Admin password**: What should the admin dashboard password be for `admin@admin.com`? I'll put it in the Express `.env` file. (Default: I'll use `Admin@2024!` if you don't specify.)

> [!NOTE]
> **Supabase Email OTP**: Make sure your Supabase project has "Email" auth enabled and OTP (not magic link) selected. Go to Supabase → Auth → Providers → Email → enable "OTP". The OTP will be 6 digits by default, but you can configure it.

> [!NOTE]
> **Express port**: The backend will run on port `3001`. The admin dashboard will proxy to it. I'll set `EXPO_PUBLIC_API_URL=http://localhost:3001` in the mobile app `.env`.

---

## Verification Plan

### After implementation:
1. Start Express: `cd backend && npm run dev` (port 3001)
2. Start admin dashboard: `cd admin-dashboard && npm run dev`
3. Start mobile: `npx expo start`

### Test flows:
- **Mobile signup**: Enter email → get OTP code from email → verify → land on home tabs
- **Mobile login**: Enter email → OTP → verify → correct role routing (customer → tabs, chef → chef tabs)  
- **Admin login**: `admin@admin.com` + password → dashboard loads
- **Create chef**: Admin clicks "Register Chef" → fills form → chef gets Supabase account → chef can log in on mobile → routes to chef tabs
