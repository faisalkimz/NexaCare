# NexaCare Patient Mobile Application — Implementation Plan

## Overview

Build the complete **NexaCare** patient-facing mobile application in React Native (Expo), faithfully recreating the design system from the Google Stitch export (119 screen folders analyzed).

**Target**: Android-first, iOS-compatible
**Stack**: Expo SDK 53, TypeScript, Expo Router, Zustand, TanStack Query

---

## Stitch Design System Extraction

From analyzing all HTML/CSS exports, the following design system has been identified:

### Colors (Material Design 3 palette)
| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#0045A9` | Main interactive elements |
| Primary Container | `#175CD3` | Filled buttons, active nav |
| Secondary | `#006B5F` | Healing teal accent |
| Surface | `#F7F9FB` | Main background |
| Surface Container Lowest | `#FFFFFF` | Cards, elevated surfaces |
| On-Surface | `#191C1E` | Primary text |
| On-Surface-Variant | `#424654` | Secondary text |
| Outline | `#737785` | Muted labels |
| Outline Variant | `#C3C6D6` | Borders, dividers |
| Error | `#BA1A1A` | Critical/destructive |
| Splash Background | `#041329` | Deep navy splash |
| Splash Accent | `#00F5D4` | Teal glow on splash |

### Typography
- **Font Family**: Manrope (all weights 400–800)
- **Display LG**: 48px / 60px / -0.02em / 700
- **Headline LG**: 32px / 40px / -0.01em / 600
- **Headline LG Mobile**: 24px / 32px / 600
- **Title LG**: 20px / 28px / 600
- **Body LG**: 18px / 28px / 400
- **Body MD**: 16px / 24px / 400
- **Label MD**: 14px / 20px / 500
- **Label SM**: 12px / 16px / 600

### Spacing & Layout
- Mobile margin: 16px
- Gutter: 24px
- Base unit: 8px
- Card radii: 24px (premium), 16px (inputs), 12px (buttons)
- Button height: 48px (primary), 40px (secondary)
- Touch targets: ≥44px
- Bottom nav: frosted glass, backdrop-blur, rounded-t-xl

### Component Patterns
- **Cards**: White bg, 24px radius, subtle shadow `0px 4px 20px rgba(16,42,67,0.04)`, 1px outline-variant border
- **Glassmorphism panels**: `rgba(255,255,255,0.85)` + `backdrop-filter: blur(12px)`
- **Buttons**: Primary filled (primary bg, white text), Outline (primary border/text), Ghost
- **Inputs**: Surface-container-low bg, 16px radius, transparent border, primary focus ring
- **Bottom nav**: 5 tabs, active = primary-container bg with filled icon, inactive = outline-variant text
- **Icons**: Material Symbols Outlined (variable fill weight)

---

## Screen Inventory (Patient-Relevant Only)

### A. Entry (9 screens)
| Stitch Folder | App Screen | Status |
|---------------|-----------|--------|
| `nexacare_splash_screen` | Splash | ✅ Complete |
| `cinematic_splash_screen_1/2/v2` | Splash variants | Duplicates — use best |
| `onboarding_connected_care_1` | Onboarding 1 | ✅ Complete |
| `onboarding_connected_care_2` | Onboarding 2 | ✅ Complete |
| `onboarding_less_waiting` | Onboarding 2 | ✅ Complete |
| `onboarding_private_protected` | Onboarding 3 | ✅ Complete |
| `welcome_sign_in` | Welcome | ✅ Complete |
| `sign_in_phone_or_email` | Sign In | ✅ Complete |
| `sign_in_password` | Password | ✅ Complete |
| `verify_code` | OTP | ✅ Complete |
| `registration_personal_details` | Registration | ✅ Complete |
| `registration_hospital_identity` | Hospital Record | ✅ Complete |
| `registration_emergency_contact` | Emergency Contact | ✅ Complete |
| `consent_privacy_preferences` | Consent | ✅ Complete |
| `secure_your_account` | Biometric | ✅ Complete |
| `account_created_successfully` | Account Created | ✅ Complete |

### B. Home & Navigation (5 screens)
| `patient_home_dashboard` | Patient Home | ✅ Complete |
| `patient_home_dashboard_refined` | Home Variant | Duplicate — merge best |
| `notifications` | Notifications | ✅ Complete |

### C. Care Discovery (5+ screens)
| `find_care` | Care Discovery | ✅ Complete |
| `find_a_doctor_search_discovery` | Doctor Search | ✅ Complete |
| `find_a_doctor_search_results` | Search Results | ✅ Complete |
| `doctor_profile_dr._musoke` | Doctor Profile | ✅ Complete |
| `doctor_profile_dr._samuel_musoke` | Doctor Profile 2 | Duplicate |
| `symptom_checker` | Symptom Guidance | ✅ Complete |
| `urgent_symptom_escalation` | Urgent Escalation | ✅ Complete |

### D. Appointment Booking (15 screens)
| `booking_appointment_type` | Visit Type | ✅ |
| `booking_select_branch` | Branch | ✅ |
| `booking_select_provider` | Provider | ✅ |
| `booking_select_date` | Date | ✅ |
| `booking_select_time` | Time | ✅ |
| `booking_date_time` | Date & Time | ✅ |
| `booking_visit_reason` | Reason | ✅ |
| `booking_appointment_details` | Details | ✅ |
| `booking_select_patient` | Patient Select | ✅ |
| `booking_insurance_verification` | Insurance | ✅ |
| `booking_payment_method` | Payment | ✅ |
| `booking_authorize_payment` | Authorize | ✅ |
| `booking_review_details` | Review | ✅ |
| `booking_confirmation` | Confirm | ✅ |
| `booking_success_confirmation_1/2` | Success | ✅ |

### E. Appointment Management (5 screens)
| `appointments_list` | List | ✅ |
| `appointment_details` | Details | ✅ |
| `visit_preparation` | Preparation | ✅ |
| `reschedule_appointment` | Reschedule | ✅ |
| `cancel_appointment` | Cancel | ✅ |

### F. Hospital Visit (6 screens)
| `digital_check_in` | Check-in | ✅ |
| `arrival_qr_code` | QR Code | ✅ |
| `live_hospital_journey` | Journey | ✅ |
| `live_hospital_journey_tracker` | Tracker | ✅ |
| `indoor_navigation` | Navigation | ✅ |

### G. Telemedicine (4 screens)
| `telemedicine_waiting_room` | Waiting Room | ✅ |
| `video_consultation` | Video Call | ✅ |
| `consultation_summary` | Summary | ✅ |
| `consultation_chat` | Chat | ✅ |

### H. Health Records (10 screens)
| `medical_records_dashboard_1/2` | Records Home | ✅ |
| `health_summary` | Summary | ✅ |
| `medical_timeline_1/2` | Timeline | ✅ |
| `laboratory_results_list` | Lab Results | ✅ |
| `lab_result_full_blood_count` | Result Detail | ✅ |
| `records_lab_results_detail` | Detail View | ✅ |
| `critical_result_alert` | Critical Alert | ✅ |
| `critical_result_alert_repaired` | Alert Repaired | ✅ |
| `radiology_result_chest_x_ray` | Radiology | ✅ |
| `records_imaging_reports` | Imaging | ✅ |
| `records_medications` | Medications | ✅ |

### I. Medication (5 screens)
| `medication_centre` | Medication Home | ✅ |
| `medication_details_amlodipine` | Details | ✅ |
| `medication_reminder` | Reminder | ✅ |
| `refill_request` | Refill | ✅ |

### J. Pharmacy (4 screens)
| `pharmacy_home_1/2` | Pharmacy Home | ✅ |
| `pharmacy_product_details` | Product | ✅ |
| `pharmacy_cart` | Cart | ✅ |
| `medicine_order_tracking` | Tracking | ✅ |

### K. Laboratory (4 screens)
| `laboratory_booking_home` | Lab Home | ✅ |
| `laboratory_test_details` | Test Details | ✅ |
| `home_sample_collection_booking` | Home Collection | ✅ |
| `laboratory_sample_tracking` | Tracking | ✅ |

### L. Billing (3 screens)
| `bills_payments_home` | Bills Home | ✅ |
| `itemized_invoice` | Invoice | ✅ |
| `payment_receipt` | Receipt | ✅ |

### M. Insurance (2 screens)
| `insurance_home` | Insurance Home | ✅ |
| `insurance_home_detailed` | Detailed | ✅ |

### N. Family (3 screens)
| `family_caregiver_hub` | Family Hub | ✅ |
| `family_caregiver_hub_detailed` | Detailed | ✅ |
| `caregiver_permissions` | Permissions | ✅ |

### O. Messages (1 screen)
| `secure_messaging_center` | Inbox | ✅ |

### P. Emergency (4 screens)
| `emergency_services_hub` | Emergency Home | ✅ |
| `emergency_location_access` | Location | ✅ |
| `request_ambulance` | Request | ✅ |
| `ambulance_dispatched` | Dispatched | ✅ |
| `live_ambulance_tracker` | Tracking | ✅ |

### Q. Recovery (1 screen)
| `recovery_plan` | Recovery Plan | ✅ |
| `daily_recovery_check_in` | Daily Check-in | ✅ |

### R. Profile & Settings (5 screens)
| `patient_profile` | Profile | ✅ |
| `privacy_consent` | Privacy | ✅ |
| `notification_settings` | Notifications | ✅ |
| `language_settings` | Language | ✅ |
| `accessibility_settings` | Accessibility | ✅ |
| `help_support` | Help | ✅ |

### Excluded (Non-Patient)
- `doctor_tablet_home_screen_1/2` — Doctor app
- `nurse_workspace_unit_3b` — Nurse app
- `hospital_command_centre_live_operations` — Admin
- `nexacare_public_website_home` — Website
- `clinician_sign_in` — Staff auth
- `patient_clinical_workspace` — Doctor view of patient
- `nexacare_os` / `nexacare_os_mobile` — System overview
- `shader` — Raw shader code

---

## Proposed Changes

### Phase 1 — Project Foundation

#### Project Setup
- Initialize Expo project with TypeScript
- Configure `app.json` with NexaCare identity
- Install core dependencies (Expo Router, Reanimated, Zustand, TanStack Query, etc.)
- Configure TypeScript strict mode

#### [NEW] `src/theme/` — Design System
- `colors.ts` — Full color palette from Stitch
- `typography.ts` — Manrope type scale
- `spacing.ts` — Spacing tokens
- `shadows.ts` — Shadow definitions
- `index.ts` — Unified theme export

#### [NEW] `src/components/` — Reusable Components
- `buttons/` — PrimaryButton, OutlineButton, GhostButton, IconButton
- `cards/` — BaseCard, GlassCard, ActionCard
- `forms/` — TextInput, PhoneInput, SegmentedControl, Select
- `feedback/` — LoadingSpinner, SkeletonLoader, EmptyState, ErrorState
- `navigation/` — BottomTabBar, ScreenHeader
- `healthcare/` — DoctorCard, AppointmentCard, MedicationCard, VitalCard, JourneyStep

#### [NEW] `src/mocks/` — Mock Data & Repositories
- `data/` — Consistent patient, doctor, appointment, medication data
- `repositories/` — Mock auth, appointments, records, payments

#### [NEW] `src/store/` — State Management
- `authStore.ts` — Authentication state (Zustand)
- `patientStore.ts` — Active patient profile
- `appointmentStore.ts` — Appointments
- `journeyStore.ts` — Hospital journey state

#### [NEW] `src/services/` — Service Layer
- `api/client.ts` — API client interface
- `storage/secureStorage.ts` — SecureStore wrapper
- `storage/asyncStorage.ts` — AsyncStorage wrapper

#### [NEW] `src/hooks/` — Custom Hooks
- `useAuth.ts`, `useNetworkStatus.ts`, `useLocalization.ts`

#### [NEW] `src/types/` — TypeScript Definitions
- `patient.ts`, `doctor.ts`, `appointment.ts`, `medication.ts`, etc.

#### [NEW] `src/utils/` — Utilities
- `formatting.ts`, `validation.ts`, `dateUtils.ts`

#### [NEW] `src/i18n/` — Localization
- `en.ts`, `lg.ts` (Luganda), `sw.ts` (Swahili)

---

### Phase 2 — Core Patient Flow

#### [NEW] `app/(auth)/` — Auth Screens
- Splash → Onboarding (3 slides) → Welcome → Sign In → OTP → Registration → Consent → Biometric → Account Created

#### [NEW] `app/(tabs)/` — Main Tab Navigation
- Home, Care, Records, Messages, Profile

#### [NEW] `app/(tabs)/home/` — Patient Home
- Greeting, Journey Card, Appointment Card, Quick Actions, Medication, Vitals

#### [NEW] `app/care/` — Care Discovery
- Find care, search doctors, specialty browsing, doctor profile

#### [NEW] `app/appointments/` — Booking Flow
- Type → Branch → Provider → Date → Time → Reason → Review → Confirm

---

### Phase 3 — Hospital Visit
- Appointment management, check-in, QR, live journey, indoor nav, telemedicine

### Phase 4 — Continuity of Care
- Records, timeline, lab results, critical alerts, medications, pharmacy, lab booking, recovery

### Phase 5 — Payments & Family
- Bills, Mobile Money, receipts, insurance, family hub, permissions, messages, notifications

### Phase 6 — Safety & Polish
- Emergency, ambulance, accessibility, localization, offline, security, tests, performance

---

## Verification Plan

### Automated Tests
- `npx jest` — Unit tests for auth, navigation, calculations, state
- `npx tsc --noEmit` — TypeScript validation
- `npx expo lint` — Linting

### Manual Verification
- `npx expo start` — Dev server
- Android emulator bundling
- Screen-by-screen visual comparison against Stitch screenshots
- Navigation flow testing (bottom tabs, back, deep links)
- Form keyboard behavior

---

> [!IMPORTANT]
> Due to the massive scope (85+ screens), I will implement Phase 1 and Phase 2 first, verify they compile and run, then continue through subsequent phases. Each phase will be verified before proceeding.
