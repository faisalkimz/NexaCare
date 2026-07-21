# Production Readiness Implementation Plan (Critical Features)

This plan covers the final critical pieces required for true production readiness: Push Notifications, Deep Linking for payments, and AppState background-to-foreground verification.

## 1. Push Notifications
Currently, the app relies entirely on WebSockets (Supabase Realtime) while open, which means users get no notifications when the app is backgrounded or closed.

### Implementation Steps
1. **Dependencies**: Run `npm install expo-notifications expo-device`.
2. **Configuration**: Add the `expo-notifications` plugin to `app.json` (to configure default icons and colors for Android).
3. **Custom Hook**: Create `src/hooks/usePushNotifications.js`. This hook will:
   - Check if running on a physical device.
   - Request notification permissions.
   - Fetch the Expo Push Token.
   - Set up foreground/background listeners.
   - Expose a method to save the token to the user's profile in Supabase.
4. **Integration**: Inject the hook into `app/_layout.js` so it runs globally when the app opens. Update `authStore` to save the token when a user logs in.

> [!WARNING]
> **Database Change Required:**
> You will need to manually run the following SQL in your Supabase Dashboard to store the tokens:
> ```sql
> ALTER TABLE public.profiles ADD COLUMN push_token TEXT;
> ```

## 2. Payment Auto-Verification (Deep Links & AppState)
Currently, Flutterwave redirects back to the app via `foodorder://payment-success?txRef=...`, but the app drops the URL and forces the user to manually click "Verify Payment". 

### Implementation Steps
1. **Deep Link Handling**: In `app/checkout/payment.js`, I will use `expo-linking`'s `useURL()` hook to intercept the redirect. If the URL contains a transaction reference and matches our pending payment, it will automatically trigger the verification logic.
2. **AppState Fallback**: Some browser flows don't redirect properly but the user switches back to the app manually. I will add an `AppState.addEventListener` in `payment.js`. If the app comes back to the `active` state while a payment is pending, it will automatically attempt verification.

---

Please click **Proceed** to allow me to install the necessary packages and implement these features!
