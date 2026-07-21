# Bantu Creations - Project Update Summary

The application has been successfully transitioned from **Yap** to **Bantu Creations**. 

## Key Changes Made

### 1. Rebranding to "Bantu Creations"
- Updated `package.json` and `app.json` with the new app name and slug.
- Updated UI components including `SplashScreen`, `SignUpScreen`, and `AboutUsScreen` with "Bantu Creations" branding.
- Changed internal storage keys to `@bantu_auth` to ensure unique session management.

### 2. Express Backend Integration
- Created a new `backend/` directory with a full Express.js setup.
- Implemented **JWT-based Authentication** for a multi-user system.
- Added routes for User Registration and Login.
- Set up a robust folder structure: `controllers`, `models`, `routes`, `middleware`, and `config`.

### 3. Multi-User System
- **Frontend**: Updated `AuthContext` to communicate with the real backend.
- **Frontend**: Connected `SignInScreen` and `SignUpScreen` to the auth service.
- **Backend**: Implemented password hashing using `bcryptjs` and token generation using `jsonwebtoken`.

### 4. Database Support (Ready to Initialize)
- Recommended **PostgreSQL** for its robustness in multi-user environments.
- Implemented **Double-Database Support**:
  - **PostgreSQL**: Configured with Sequelize (Models created).
  - **MongoDB**: Configured with Mongoose (Models created).
- Database initialization is separated as requested ("last thing to add") in `backend/src/config/db.ts`.

---

## How to Get Started

### Backend Setup
1. Open a terminal in the `backend` folder:
   ```bash
   cd backend
   npm install
   ```
2. Configure your environment in `.env`:
   - Set `DATABASE_URL` for Postgres or `MONGODB_URI` for Mongo.
   - Set a secure `JWT_SECRET`.
3. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Ensure dependencies are installed in the root folder:
   ```bash
   npm install
   ```
2. Start the Expo app:
   ```bash
   npx expo start
   ```

Everything is now **"kawa"** (smooth and ready to go)!
