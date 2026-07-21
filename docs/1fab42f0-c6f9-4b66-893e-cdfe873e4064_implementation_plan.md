# Next 5 Missing Screens — NexaCare

## Current State

**What's already built:**
| Area | Screens | Status |
|------|---------|--------|
| Startup | `splash`, `onboarding`, `welcome` | ✅ Done |
| Auth | `signin`, `register`, `otp`, `biometrics`, `consent`, `connect-record`, `emergency-contact`, `account-created` | ✅ Done |
| Tabs | `index` (Home), `care`, `records`, `messages`, `profile` | ✅ Done |
| Care flows | `care/search`, `care/symptoms`, `care/urgent`, `care/doctor/[id]` | ✅ Done |
| Appointments | `appointments/index`, `appointments/confirmation` | ✅ Done |

**What's missing** (based on types, mock data, and typical hospital app flows):

## Proposed Batch — 5 New Screens

### 1. Notifications Screen
**Route:** `notifications/index.tsx`

Full notifications center. Uses `mockNotifications` data. Shows appointment reminders, medication alerts, lab results, with read/unread state, icons by type, timestamps, and a "Mark all read" action.

---

### 2. Appointment Booking Screen
**Route:** `appointments/book.tsx`

The actual booking flow — select a doctor, pick a date from a calendar, choose a time slot, add a visit reason, and confirm. This is the critical missing piece since the app has appointment listing and confirmation, but no booking UI.

---

### 3. Medication Tracker Screen
**Route:** `medications/index.tsx`

Uses `mockMedications` data. Shows today's medication schedule with due times, taken/missed/upcoming states, a daily timeline, and refill info. Tap to mark as taken/skipped.

---

### 4. Lab Results Detail Screen
**Route:** `records/lab-result/[id].tsx`

Detailed view of a single lab result (linked from Records tab). Shows test name, date, reviewed-by doctor, individual test items with values, units, reference ranges, and color-coded status (normal/high/critical).

---

### 5. Billing & Payments Screen
**Route:** `billing/index.tsx`

Uses `mockBill` + `mockInsurance` data. Shows current bill breakdown, insurance contribution vs patient amount, payment status, and mobile money payment options (MTN MoMo, Airtel Money).

---

## Design Approach

All screens will follow the existing patterns:
- `SafeAreaView` with `edges={['top']}`
- `ScrollView` with consistent `contentContainerStyle`
- Material Icons via `@expo/vector-icons`
- Theme tokens from `../../theme` (colors, typography, spacing, radii, shadows)
- Mock data from `../../mocks/data`
- Back navigation via `useRouter().back()`
- Consistent header pattern with back button + title
- Card-based layouts with the existing `Card` component or inline card styles

## Verification Plan

### Manual Verification
- Each screen renders without errors on the dev server
- Navigation to/from each screen works
- All mock data displays correctly
- Responsive layout works on different screen sizes
