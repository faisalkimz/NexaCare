# Auth Implementation Walkthrough

## What Was Built

Full end-to-end authentication across three parts of the stack:

| Part | Auth Method | Status |
|---|---|---|
| Mobile App (React Native) | Supabase Email OTP | ✅ Done |
| Admin Dashboard (React) | Express JWT | ✅ Done |
| Express Backend | Supabase service_role | ✅ Done |

---

## 🚀 How to Start Everything

### Terminal 1 — Express Backend
```bash
cd backend
npm run dev
# Runs on http://localhost:3001
```

### Terminal 2 — Admin Dashboard
```bash
cd admin-dashboard
npm run dev
# Runs on http://localhost:5173
```

### Terminal 3 — Mobile App
```bash
npx expo start
# Scan QR with Expo Go
```

---

## ⚠️ One Required Setup Step

Open [`backend/.env`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/backend/.env) and replace the placeholder:

```env
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

👉 Get it from: **Supabase Dashboard → Settings → API → service_role** (secret key)

Without this, chef creation from the dashboard won't work (needs to bypass RLS).

---

## Auth Flows

### Mobile — Customer Sign Up
1. Open app → **Sign Up** → enter name + email
2. Supabase sends 6-digit OTP to email
3. Enter code on **Verification** screen
4. Profile created in DB → routed to `/(tabs)` (customer home)

### Mobile — Customer / Chef Login
1. Open app → **Log In** → enter email
2. Supabase sends 6-digit OTP
3. Verify code → profile role fetched from DB
4. **Customer** → `/(tabs)` | **Chef** → `/(chef)`

### Admin Dashboard — Login
1. Open `http://localhost:5173`
2. Enter `admin@admin.com` + `Admin@2024!`
3. Express validates → returns JWT → stored in sessionStorage
4. Dashboard loads (session persists across page refreshes)

### Admin — Create Chef Account
1. Go to **Chef Management** tab
2. Click **+ Register Chef**
3. Fill: Name, Email, Restaurant Name, Phone
4. Express calls Supabase Admin API with service_role → creates real account
5. Chef appears in list immediately
6. Chef receives OTP email → logs into mobile app → routed to chef interface

---

## Files Created / Modified

### New Files
| File | Purpose |
|---|---|
| [`backend/index.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/backend/index.js) | Express server — all admin endpoints |
| [`backend/package.json`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/backend/package.json) | Backend deps (express, jwt, supabase, cors) |
| [`backend/.env`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/backend/.env) | Backend secrets |
| [`src/services/authService.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/src/services/authService.js) | Supabase OTP helpers |
| [`admin-dashboard/src/services/api.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/admin-dashboard/src/services/api.js) | Admin API client (all Express calls) |
| [`admin-dashboard/.env`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/admin-dashboard/.env) | Dashboard env (VITE_API_URL) |

### Modified Files
| File | What Changed |
|---|---|
| [`src/store/authStore.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/src/store/authStore.js) | Added `initialize()`, `isLoading`, session restore |
| [`app/_layout.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/_layout.js) | Auth state listener, loading spinner on startup |
| [`app/index.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/index.js) | Waits for `isLoading` before routing |
| [`app/(auth)/login.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(auth)/login.js) | Email-only → OTP → navigate to verify |
| [`app/(auth)/signup.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(auth)/signup.js) | Name + email → OTP → navigate to verify |
| [`app/(auth)/verification.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(auth)/verification.js) | Real Supabase OTP verify, 6-digit, role routing |
| [`app/(auth)/forgot-password.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(auth)/forgot-password.js) | OTP sign-in (consistent with passwordless model) |
| [`app/(tabs)/profile.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(tabs)/profile.js) | Real signout (Supabase + store), real user name/email |
| [`app/(chef)/profile.js`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(chef)/profile.js) | Real signout (Supabase + store), real user name/email |
| [`admin-dashboard/src/App.jsx`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/admin-dashboard/src/App.jsx) | JWT token management, session restore from sessionStorage |
| [`admin-dashboard/src/pages/Login.jsx`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/admin-dashboard/src/pages/Login.jsx) | Hits Express API, only admin@admin.com works |
| [`admin-dashboard/src/pages/Chefs.jsx`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/admin-dashboard/src/pages/Chefs.jsx) | Real API — create/list/toggle/delete real accounts |
| [`admin-dashboard/src/pages/Users.jsx`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/admin-dashboard/src/pages/Users.jsx) | Real API — list real customers from Supabase |
| [`.env`](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/.env) | Added EXPO_PUBLIC_API_URL=http://localhost:3001 |

---

## Express API Endpoints

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | None | Health check |
| `POST` | `/api/admin/login` | None | Admin sign in → JWT |
| `GET` | `/api/admin/chefs` | JWT | List all chefs |
| `POST` | `/api/admin/chefs` | JWT | Create chef account |
| `PATCH` | `/api/admin/chefs/:id` | JWT | Toggle chef status |
| `DELETE` | `/api/admin/chefs/:id` | JWT | Delete chef account |
| `GET` | `/api/admin/users` | JWT | List all customers |
| `GET` | `/api/admin/stats` | JWT | Dashboard stats |

---

## Supabase OTP Setup Reminder

Make sure in your Supabase project:
1. **Authentication → Providers → Email** is enabled
2. **OTP** is the sign-in method (not magic link redirect)
3. OTP expiry can be configured under **Auth → Email Templates**
