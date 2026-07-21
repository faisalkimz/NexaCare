# Next 5 Screens Batch — NexaCare OS

We are ready to build the next batch of 5 screens to complete the patient care experience.

---

## Proposed Next 5 Screens

### 1. Doctor Chat & Consultation (`src/app/messages/[id].tsx`)
- Active 1-on-1 chat interface with Dr. Daniel Okello / Care Coordinator.
- Real-time message bubbles, timestamps, attachment support (lab PDF, prescription photos), and voice call trigger header.

---

### 2. Family Health Profiles (`src/app/family/index.tsx`)
- Manage linked family members (e.g., Malik Ssentongo - Son, Sarah Nansubuga - Mother).
- Granular permission controls (appointments access, medical records sharing, billing delegation).
- Add new dependent profile flow.

---

### 3. Vitals & Health Metrics Tracker (`src/app/vitals/index.tsx`)
- Detailed health trends for Blood Pressure, Heart Rate, Blood Glucose, and O2 Saturation.
- Historic trend logs, normal range indicators, and a "+ Log Vitals" manual entry modal/form.

---

### 4. Appointment Details & Manage (`src/app/appointments/[id].tsx`)
- Comprehensive view of an upcoming/past appointment.
- Check-in QR code, floor directions, doctor bio link, reschedule & cancel options, and add-to-calendar sync.

---

### 5. Emergency Ambulance & Dispatch (`src/app/care/emergency.tsx`)
- Urgent 1-tap SOS emergency trigger with real-time GPS location sharing.
- Ambulance dispatch status tracking (ETA, vehicle number, paramedic contact).
- Immediate hotline dial for NexaCare ER.

---

## Verification Plan

### Manual Verification
- Test interactive chat input & attachment buttons in `messages/[id]`.
- Verify family member switching and permission toggles in `family`.
- Verify vitals entry and trend charts in `vitals`.
- Verify appointment management actions in `appointments/[id]`.
- Test SOS trigger animation in `care/emergency`.
