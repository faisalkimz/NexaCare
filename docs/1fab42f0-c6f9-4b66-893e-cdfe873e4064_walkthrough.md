# Walkthrough — NexaCare New Screens Batch

We built and integrated **5 new screens** for the NexaCare mobile application, using the unified design system, theme tokens, and mock data.

---

## 1. Notifications Center
**File:** [index.tsx](file:///c:/Users/Coding-Kimz/Desktop/crazy/Hospitalapp/NexaCare/src/app/notifications/index.tsx)

- **Features:**
  - Header with back button, title, unread count badge, and a "Read All" action button.
  - Filter tabs ("All" vs "Unread").
  - Categorized notification cards with distinct color icons (`appointment`, `medication`, `lab-result`, `payment`, `emergency`).
  - Interactive unread state toggling and empty state screen.

---

## 2. Appointment Booking
**File:** [book.tsx](file:///c:/Users/Coding-Kimz/Desktop/crazy/Hospitalapp/NexaCare/src/app/appointments/book.tsx)

- **Features:**
  - **Specialist Selector:** Horizontal scrollable doctor cards showing rating, specialty, and avatar.
  - **Consultation Type:** Toggle between *In-Person Visit* and *Video Consultation*.
  - **Date Selector:** Interactive 7-day calendar row.
  - **Time Slots:** Morning and Afternoon slot chips.
  - **Reason for Visit:** Multiline text input.
  - **Dynamic Booking Summary:** Real-time summary box & CTA navigating to booking confirmation.

---

## 3. Medication Tracker
**File:** [index.tsx](file:///c:/Users/Coding-Kimz/Desktop/crazy/Hospitalapp/NexaCare/src/app/medications/index.tsx)

- **Features:**
  - **Adherence Banner:** Shows percentage adherence and fraction of meds taken.
  - **Filter Tabs:** All, Due, and Taken.
  - **Medication Cards:** Checkbox to mark medications as taken/due, dosage info, frequency, prescribed doctor, and refill count.
  - **Instruction Callouts:** Highlighted dosage instructions box per medication.

---

## 4. Lab Result Details
**File:** `[id].tsx` ([lab-result/[id].tsx](file:///c:/Users/Coding-Kimz/Desktop/crazy/Hospitalapp/NexaCare/src/app/records/lab-result/[id].tsx))

- **Features:**
  - **Overview Banner:** Status pill (*Normal / Reviewed* vs *Attention Required*), category, test name, and reviewing doctor.
  - **Critical Alert Box:** Banner highlighting out-of-range values (e.g. elevated Potassium level).
  - **Parameter Table:** Itemized breakdown of parameter, result value with units, reference ranges, and color-coded status badges.
  - **Doctor Note & CTAs:** Clinical summary note, "Download PDF", and "Ask Doctor" action buttons.

---

## 5. Billing & Payments
**File:** [index.tsx](file:///c:/Users/Coding-Kimz/Desktop/crazy/Hospitalapp/NexaCare/src/app/billing/index.tsx)

- **Features:**
  - **Invoice Summary Banner:** Gross bill, insurance covered amount, patient payable total, and unpaid/paid status badge.
  - **Insurance Card:** Active coverage details and member number.
  - **Itemized Invoice:** List of consultation, lab, and prescription charges.
  - **Payment Integration:** Selection of MTN Mobile Money, Airtel Money, or Card, with phone input and interactive payment trigger.

---

## Routing Update
Updated [src/app/_layout.tsx](file:///c:/Users/Coding-Kimz/Desktop/crazy/Hospitalapp/NexaCare/src/app/_layout.tsx#L65-L74) to include all 5 new routes in the protected stack flow.
