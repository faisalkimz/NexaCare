# Global Location Selection System

This plan engineers a full **location-first delivery system** — like Glovo/Bolt Food — where every user must choose a delivery location after login, that location is persisted globally, it gates which restaurants are shown, and an **"Out of delivery area"** bottom-sheet fires whenever the GPS shows the user is outside their chosen zone.

---

## What Changes

### Behavior Flow
1. **After login/signup** → User is sent to a **new `location-picker` screen** (replaces current basic `location.js`). They can:
   - Let the app auto-detect their position (GPS)
   - Search for any city/area worldwide (not restricted)
   - Pick from their **saved delivery addresses**
2. **Location is stored globally** in `locationStore` (Zustand + AsyncStorage) — survives logout/re-login.
3. On every app open, `app/index.js` checks: **authenticated but no location selected?** → redirect to location picker.
4. **Home screen** — top "DELIVER TO" bar shows active location. Tap → opens location picker.
5. **Restaurant list** — filtered by the selected location's city/area.
6. **GPS drift detection** — when user opens the app, if GPS says they are >50 km from their saved delivery address, an **"Out of delivery area" bottom-sheet** pops up (matching the image you showed) listing their saved addresses and an "Add a new address" button.

---

## Proposed Changes

### 1. Mock Data — add location metadata to restaurants

#### [MODIFY] [data.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/src/services/mock/data.js)
- Add `city`, `area`, `lat`, `lng` fields to each restaurant so filtering by location works.
- Add a `deliveryZones` export — a list of globally available cities users can pick from (no geo-fencing).

---

### 2. Location Store — upgrade

#### [MODIFY] [locationStore.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/src/store/locationStore.js)
- Add `savedAddresses: []` — persisted list of addresses the user has saved (label, coords, city).
- Add `addSavedAddress(addr)`, `removeSavedAddress(id)`, `setActiveAddress(id)` actions.
- Add `detectedCoords` — the raw GPS coords (separate from chosen delivery address).
- Keep existing `address`, `coords`, `isLocationSet` for active delivery location.

---

### 3. Location Picker Screen — full rebuild

#### [MODIFY] [location.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(auth)/location.js)
Full redesign into a premium location-picker screen:
- **Top section**: GPS detect button + search bar ("Search city or area…")
- **Searchable cities list** from `deliveryZones` in mock data (worldwide)
- **Saved addresses section** (labelled Home, Work, School, Other)
- On select → saves to store, navigates to `/(tabs)`.
- Used on first login AND when tapping the home header.

---

### 4. "Out of Delivery Area" Bottom-Sheet

#### [NEW] [OutOfAreaSheet.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/src/components/shared/OutOfAreaSheet.js)
A modal bottom-sheet (matching the screenshot) that:
- Shows title **"Out of delivery area"** + subtitle "Please, choose another address to order:"
- Lists all saved addresses with house/school icon, label, and edit button
- "Add a new address" CTA at bottom
- Closes (X button) or on address select → updates active location
- Triggered from `app/index.js` when GPS drift > 50 km is detected.

---

### 5. App Entry — gate on location + drift check

#### [MODIFY] [index.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/index.js)
- If authenticated but `!isLocationSet` → redirect to `/(auth)/location`.
- After location is set, run GPS drift check silently. If user is >50 km from active address → set a flag `outOfArea: true` in locationStore.
- The home screen reads this flag and shows `OutOfAreaSheet`.

---

### 6. Home Screen — location-aware filtering + header

#### [MODIFY] [index.js (tabs)](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(tabs)/index.js)
- "DELIVER TO" header is now tappable → goes to location picker (not address form).
- Restaurants filtered by `selectedLocation.city` against restaurant `city` field.
- If `outOfArea` flag is set → auto-show `OutOfAreaSheet` as an overlay.
- Show "No restaurants in [city]" empty state if no restaurants match.

---

### 7. Profile Address Screen — wire to location store

#### [MODIFY] [address.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/profile/address.js)
- Load `savedAddresses` from `locationStore` instead of hardcoded data.
- "Select" sets the active delivery address.
- "Edit" opens an inline form to rename/update the address.
- "Add new address" → opens location picker.
- Delete address support.

---

### 8. App Layout — register location picker as a stack screen

#### [MODIFY] [_layout.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/_layout.js)
- Add `<Stack.Screen name="location-picker" />` as a named modal route so the home header can push to it without going through auth flow.

#### [NEW] [location-picker.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/location-picker.js)
A standalone screen that wraps the location picker logic for use from within the tabs (not just auth flow).

---

## Verification Plan

### Manual Verification
1. Fresh install → after signup + OTP → location picker screen appears, select a city → lands on home screen showing restaurants from that city.
2. Logout → re-login → location is still remembered (AsyncStorage), goes straight to home.
3. Change location from home header → opens picker → select new city → restaurants update.
4. GPS drift simulation: change phone GPS to a far location → reopen app → "Out of delivery area" sheet appears.
5. Profile > My Address → saved addresses shown → selecting one updates active delivery location.

> [!NOTE]
> Since this is a mock-data app (no real Supabase restaurant-location tables yet), filtering is done entirely client-side based on the city field we add to each restaurant in `data.js`. When the backend is ready, this same pattern applies — the active `city` from locationStore will be passed as a query parameter.

> [!IMPORTANT]
> The "Out of delivery area" detection uses `expo-location` to get a background GPS check. This only fires when the app is in foreground. No background location permission is needed.
