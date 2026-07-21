# NexaCare OS — Connected Healthcare Mobile Application 🏥

NexaCare OS is a human-centered, premium healthcare and clinical management mobile application built with **React Native**, **Expo Router**, and a unified custom **Design System**.

![NexaCare OS Design Board](./assets/images/app-design-board.png)

---

## 🌟 Key Features & Navigation Guide

### Built Screens & Access Methods:

| Feature / Screen | Route Path | Access Path from UI |
|---|---|---|
| 🔔 **Notifications Center** | `/notifications` | Tap the **Notification Bell** on top app bar of Home / Records |
| 📅 **Appointment Booking** | `/appointments/book` | Tap **"Book Appointment"** quick action on Home screen |
| 💊 **Medication Tracker** | `/medications` | Tap **"Order/Meds"** quick action on Home or Medication Card |
| 🧪 **Lab Result Details** | `/records/lab-result/[id]` | Tap **Recent Results** widget on Home or Lab items in Records tab |
| 💳 **Billing & Payments** | `/billing` | Tap **"Pay Bill"** quick action on Home or Insurance & Billing in Profile |
| 🚀 **Onboarding & Splash** | `/splash`, `/onboarding` | Automatically loads on app startup |
| 🔑 **Authentication & Security** | `/(auth)/*` | Sign In, Register, OTP, Biometrics, Emergency Contact & Consent |
| 👨‍⚕️ **Care & Specialists** | `/care/search`, `/care/doctor/[id]` | Search specialists, symptom checker, urgent care, doctor profiles |

---

## 📁 Project Structure

```
NexaCare/
├── assets/
│   └── images/              # App design board, onboarding illustrations, logos
├── docs/                    # Collected project documentation, plans, & walkthroughs
├── src/
│   ├── app/                 # Expo Router file-based routing
│   │   ├── (auth)/          # Authentication flows (signin, register, biometrics...)
│   │   ├── (tabs)/          # Bottom navigation tabs (Home, Care, Records, Messages, Profile)
│   │   ├── appointments/    # Appointment booking & confirmation screens
│   │   ├── billing/         # Invoice & mobile money payment screen
│   │   ├── care/            # Specialist search, doctor profiles, symptoms
│   │   ├── medications/     # Daily medication tracker & adherence
│   │   ├── notifications/   # App notifications center
│   │   ├── records/         # Medical records & lab result details
│   │   ├── onboarding.tsx   # Visual onboarding walkthrough
│   │   └── splash.tsx       # Animated branded splash screen
│   ├── components/          # Reusable UI design system components
│   ├── hooks/               # Localization, responsive layout, color scheme hooks
│   ├── mocks/               # Comprehensive patient & clinical mock data
│   ├── store/               # Zustand auth store & persistence
│   └── theme/               # Material 3 based color palette, typography & spacing tokens
```

---

## 📚 Project Documentation

All implementation plans, architecture guides, and development task lists have been consolidated into the [`docs/`](./docs) directory.

---

## 🚀 Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. Open in **Expo Go**, iOS Simulator, Android Emulator, or Web browser.
