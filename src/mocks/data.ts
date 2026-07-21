/**
 * NexaCare — Consistent Mock Data
 * All patient data is fictional and consistent across screens.
 */
import type { Patient, Doctor, Appointment, Medication, LabResult, Bill, InsuranceInfo, FamilyMember, Vitals, Specialty, Conversation, AppNotification, JourneyStage } from '../types';

// ── Primary Patient ──────────────────────────────────────
export const mockPatient: Patient = {
  id: 'p-001',
  patientNumber: 'NX-204831',
  firstName: 'Amina',
  lastName: 'Nansubuga',
  fullName: 'Amina Nansubuga',
  dateOfBirth: '1990-03-15',
  gender: 'female',
  phone: '+256770123456',
  email: 'amina.nansubuga@email.com',
  bloodGroup: 'O+',
  allergies: ['Penicillin'],
  conditions: ['Hypertension'],
  location: 'Kampala, Uganda',
  avatarUrl: undefined,
  emergencyContacts: [
    {
      id: 'ec-001',
      name: 'David Nansubuga',
      relationship: 'Spouse',
      phone: '+256770654321',
    },
  ],
  insurance: {
    id: 'ins-001',
    provider: 'Jubilee Health Insurance',
    memberNumber: 'JHI-984201',
    status: 'active',
    expiryDate: '2026-12-31',
    coverageType: 'Comprehensive',
  },
};

// ── Doctor ────────────────────────────────────────────────
export const mockDoctor: Doctor = {
  id: 'd-001',
  name: 'Dr. Daniel Okello',
  title: 'Consultant Cardiologist',
  specialty: 'Cardiology',
  experience: '12 years',
  languages: ['English', 'Luganda', 'Swahili'],
  rating: 4.9,
  reviewCount: 247,
  avatarUrl: undefined,
  hospital: 'NexaCare Medical Centre',
  department: 'Cardiology, Level 2',
  availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  bio: 'Dr. Okello is a consultant cardiologist with 12 years of experience in interventional cardiology and heart failure management. He is passionate about preventive cardiac care.',
};

export const mockDoctors: Doctor[] = [
  mockDoctor,
  {
    id: 'd-002',
    name: 'Dr. Sarah Mukasa',
    title: 'Pediatrician',
    specialty: 'Pediatrics',
    experience: '8 years',
    languages: ['English', 'Luganda'],
    rating: 4.8,
    reviewCount: 189,
    hospital: 'NexaCare Medical Centre',
    department: 'Pediatrics, Level 1',
    availability: ['Mon', 'Tue', 'Thu', 'Fri'],
    bio: 'Dr. Mukasa specializes in pediatric health and child development.',
  },
  {
    id: 'd-003',
    name: 'Dr. James Ochieng',
    title: 'Dermatologist',
    specialty: 'Dermatology',
    experience: '10 years',
    languages: ['English', 'Swahili'],
    rating: 4.7,
    reviewCount: 156,
    hospital: 'NexaCare Medical Centre',
    department: 'Dermatology, Level 3',
    availability: ['Mon', 'Wed', 'Fri'],
    bio: 'Dr. Ochieng is a board-certified dermatologist specializing in clinical and cosmetic dermatology.',
  },
  {
    id: 'd-004',
    name: 'Dr. Grace Namuli',
    title: 'Obstetrician & Gynaecologist',
    specialty: 'Obstetrics & Gynaecology',
    experience: '15 years',
    languages: ['English', 'Luganda', 'Swahili'],
    rating: 4.9,
    reviewCount: 312,
    hospital: 'NexaCare Medical Centre',
    department: 'Maternity, Level 2',
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    bio: 'Dr. Namuli is a senior obstetrician with expertise in high-risk pregnancies.',
  },
];

// ── Nurse ────────────────────────────────────────────────
export const mockNurse = {
  id: 'n-001',
  name: 'Nurse Grace Achieng',
  title: 'Care Coordinator',
  avatarUrl: undefined,
};

// ── Upcoming Appointment ────────────────────────────────
export const mockAppointment: Appointment = {
  id: 'apt-001',
  patientId: 'p-001',
  doctorId: 'd-001',
  doctor: mockDoctor,
  date: '2026-07-22',
  time: '10:30 AM',
  type: 'in-person',
  status: 'confirmed',
  department: 'Cardiology',
  location: 'NexaCare Medical Centre',
  floor: 'Level 2',
  visitReason: 'Routine cardiac check-up and blood pressure review',
  insuranceVerified: true,
};

export const mockAppointments: Appointment[] = [
  mockAppointment,
  {
    id: 'apt-002',
    patientId: 'p-001',
    doctorId: 'd-002',
    doctor: mockDoctors[1],
    date: '2026-07-29',
    time: '2:00 PM',
    type: 'telemedicine',
    status: 'confirmed',
    department: 'Pediatrics',
    location: 'Online',
    floor: '',
    visitReason: "Malik's vaccination follow-up",
  },
  {
    id: 'apt-003',
    patientId: 'p-001',
    doctorId: 'd-001',
    doctor: mockDoctor,
    date: '2026-07-15',
    time: '9:00 AM',
    type: 'in-person',
    status: 'completed',
    department: 'Cardiology',
    location: 'NexaCare Medical Centre',
    floor: 'Level 2',
    visitReason: 'Echocardiogram review',
  },
];

// ── Medication ──────────────────────────────────────────
export const mockMedication: Medication = {
  id: 'med-001',
  name: 'Amlodipine 5 mg',
  dosage: '5 mg',
  instructions: 'One tablet after breakfast',
  frequency: 'Once daily',
  dueTime: '8:00 AM',
  status: 'due',
  prescribedBy: 'Dr. Daniel Okello',
  startDate: '2026-01-10',
  refillsRemaining: 3,
};

export const mockMedications: Medication[] = [
  mockMedication,
  {
    id: 'med-002',
    name: 'Losartan 50 mg',
    dosage: '50 mg',
    instructions: 'One tablet before bed',
    frequency: 'Once daily',
    dueTime: '9:00 PM',
    status: 'upcoming',
    prescribedBy: 'Dr. Daniel Okello',
    startDate: '2026-03-05',
    refillsRemaining: 5,
  },
];

// ── Lab Results ─────────────────────────────────────────
export const mockNormalLabResult: LabResult = {
  id: 'lab-001',
  testName: 'Full Blood Count',
  category: 'Haematology',
  date: '2026-07-18',
  status: 'reviewed',
  reviewedBy: 'Dr. Daniel Okello',
  isCritical: false,
  summary: 'Within expected range',
  results: [
    { name: 'Haemoglobin', value: '14.2', unit: 'g/dL', referenceRange: '12.0–16.0', status: 'normal' },
    { name: 'White Blood Cells', value: '7.5', unit: '×10⁹/L', referenceRange: '4.0–11.0', status: 'normal' },
    { name: 'Platelets', value: '250', unit: '×10⁹/L', referenceRange: '150–400', status: 'normal' },
  ],
};

export const mockCriticalLabResult: LabResult = {
  id: 'lab-002',
  testName: 'Renal Function',
  category: 'Biochemistry',
  date: '2026-07-19',
  status: 'critical',
  reviewedBy: 'Dr. Daniel Okello',
  isCritical: true,
  summary: 'Result needs attention',
  results: [
    { name: 'Serum Potassium', value: '6.2', unit: 'mmol/L', referenceRange: '3.5–5.1', status: 'critical' },
    { name: 'Serum Creatinine', value: '1.1', unit: 'mg/dL', referenceRange: '0.7–1.3', status: 'normal' },
  ],
};

// ── Vitals ───────────────────────────────────────────────
export const mockVitals: Vitals = {
  bloodPressure: { systolic: 122, diastolic: 78 },
  heartRate: 74,
  bloodGlucose: 5.4,
  temperature: 36.6,
  oxygenSaturation: 98,
  lastUpdated: '2026-07-18T08:30:00Z',
};

// ── Bill ────────────────────────────────────────────────
export const mockBill: Bill = {
  id: 'bill-001',
  date: '2026-07-22',
  items: [
    { description: 'Consultation', amount: 80000, category: 'Consultation' },
    { description: 'Laboratory - Full Blood Count', amount: 45000, category: 'Laboratory' },
  ],
  insuranceContribution: 90000,
  patientAmount: 35000,
  totalAmount: 125000,
  status: 'unpaid',
};

// ── Insurance ───────────────────────────────────────────
export const mockInsurance: InsuranceInfo = {
  id: 'ins-001',
  provider: 'Jubilee Health Insurance',
  memberNumber: 'JHI-984201',
  status: 'active',
  expiryDate: '2026-12-31',
  coverageType: 'Comprehensive',
};

// ── Family Members ──────────────────────────────────────
export const mockFamilyMembers: FamilyMember[] = [
  {
    id: 'fm-001',
    name: 'Malik Ssentongo',
    relationship: 'Son',
    age: 7,
    accessLevel: {
      appointments: true,
      records: true,
      results: true,
      medication: true,
      messages: true,
      billing: true,
      emergency: true,
    },
  },
  {
    id: 'fm-002',
    name: 'Sarah Nansubuga',
    relationship: 'Mother',
    age: 68,
    accessLevel: {
      appointments: true,
      records: false,
      results: false,
      medication: true,
      messages: false,
      billing: false,
      emergency: true,
    },
  },
];

// ── Journey Stages ──────────────────────────────────────
export const mockJourneyStages: JourneyStage[] = [
  { id: 'arrival', name: 'Checked in', status: 'completed', timestamp: '10:15 AM' },
  { id: 'registration', name: 'Registration complete', status: 'completed', timestamp: '10:18 AM' },
  { id: 'triage', name: 'Triage complete', status: 'completed', timestamp: '10:25 AM' },
  { id: 'doctor-wait', name: 'Waiting', status: 'current', department: 'Cardiology, Level 2' },
  { id: 'consultation', name: 'With doctor', status: 'upcoming' },
];

// ── Specialties ─────────────────────────────────────────
export const mockSpecialties: Specialty[] = [
  { id: 'sp-01', name: 'General Medicine', description: 'Primary care & checkups', icon: 'stethoscope', doctorCount: 12 },
  { id: 'sp-02', name: 'Pediatrics', description: 'Care for infants & children', icon: 'child_care', doctorCount: 8 },
  { id: 'sp-03', name: 'Maternity', description: 'Pregnancy & childbirth', icon: 'pregnant_woman', doctorCount: 6 },
  { id: 'sp-04', name: 'Cardiology', description: 'Heart health specialists', icon: 'cardiology', doctorCount: 5 },
  { id: 'sp-05', name: 'Dental', description: 'Oral care & surgery', icon: 'dentistry', doctorCount: 4 },
  { id: 'sp-06', name: 'Dermatology', description: 'Skin, hair & nail care', icon: 'dermatology', doctorCount: 3 },
  { id: 'sp-07', name: 'Mental Health', description: 'Therapy & psychiatry', icon: 'psychology', doctorCount: 4 },
  { id: 'sp-08', name: 'Orthopedics', description: 'Bone & joint specialists', icon: 'orthopedics', doctorCount: 5 },
];

// ── Conversations ───────────────────────────────────────
export const mockConversations: Conversation[] = [
  {
    id: 'conv-001',
    participantName: 'Dr. Daniel Okello',
    participantRole: 'Cardiologist',
    lastMessage: 'Your blood pressure readings look stable. Continue with the current medication.',
    lastMessageTime: '2026-07-18T14:30:00Z',
    unreadCount: 1,
    messages: [],
  },
  {
    id: 'conv-002',
    participantName: 'Nurse Grace Achieng',
    participantRole: 'Care Coordinator',
    lastMessage: 'Your appointment on the 22nd is confirmed. Please arrive 15 minutes early.',
    lastMessageTime: '2026-07-17T09:15:00Z',
    unreadCount: 0,
    messages: [],
  },
  {
    id: 'conv-003',
    participantName: 'NexaCare Pharmacy',
    participantRole: 'Pharmacy',
    lastMessage: 'Your prescription refill is ready for pickup.',
    lastMessageTime: '2026-07-16T11:00:00Z',
    unreadCount: 0,
    messages: [],
  },
];

// ── Notifications ───────────────────────────────────────
export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-001',
    title: 'Appointment Reminder',
    body: 'Your appointment with Dr. Daniel Okello is tomorrow at 10:30 AM',
    type: 'appointment',
    timestamp: '2026-07-21T08:00:00Z',
    isRead: false,
  },
  {
    id: 'notif-002',
    title: 'Medication Due',
    body: 'Time to take Amlodipine 5 mg',
    type: 'medication',
    timestamp: '2026-07-20T08:00:00Z',
    isRead: false,
  },
  {
    id: 'notif-003',
    title: 'Lab Results Ready',
    body: 'Your Full Blood Count results are now available',
    type: 'lab-result',
    timestamp: '2026-07-18T15:00:00Z',
    isRead: true,
  },
];
