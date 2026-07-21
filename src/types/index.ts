/**
 * NexaCare — Core Type Definitions
 */

// ── Patient ──────────────────────────────────────────────
export interface Patient {
  id: string;
  patientNumber: string;
  firstName: string;
  lastName: string;
  fullName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  phone: string;
  email?: string;
  bloodGroup: string;
  allergies: string[];
  conditions: string[];
  location: string;
  avatarUrl?: string;
  emergencyContacts: EmergencyContact[];
  insurance?: InsuranceInfo;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

// ── Doctor ───────────────────────────────────────────────
export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experience: string;
  languages: string[];
  rating: number;
  reviewCount: number;
  avatarUrl?: string;
  hospital: string;
  department: string;
  availability: string[];
  bio: string;
}

// ── Appointment ──────────────────────────────────────────
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctor: Doctor;
  date: string;
  time: string;
  type: AppointmentType;
  status: AppointmentStatus;
  department: string;
  location: string;
  floor: string;
  notes?: string;
  visitReason?: string;
  insuranceVerified?: boolean;
}

export type AppointmentType = 'in-person' | 'telemedicine' | 'follow-up' | 'emergency';
export type AppointmentStatus = 'confirmed' | 'pending' | 'checked-in' | 'in-progress' | 'completed' | 'cancelled' | 'rescheduled';

// ── Medication ───────────────────────────────────────────
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  instructions: string;
  frequency: string;
  dueTime: string;
  status: MedicationStatus;
  prescribedBy: string;
  startDate: string;
  endDate?: string;
  refillsRemaining?: number;
}

export type MedicationStatus = 'due' | 'taken' | 'missed' | 'skipped' | 'upcoming';

// ── Lab Result ───────────────────────────────────────────
export interface LabResult {
  id: string;
  testName: string;
  category: string;
  date: string;
  status: LabResultStatus;
  reviewedBy?: string;
  results?: LabTestItem[];
  isCritical: boolean;
  summary?: string;
}

export interface LabTestItem {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'high' | 'low' | 'critical';
}

export type LabResultStatus = 'pending' | 'processing' | 'ready' | 'reviewed' | 'critical';

// ── Hospital Journey ────────────────────────────────────
export interface JourneyStage {
  id: string;
  name: string;
  status: 'completed' | 'current' | 'upcoming';
  timestamp?: string;
  department?: string;
  details?: string;
}

export type JourneyStageId =
  | 'arrival'
  | 'registration'
  | 'payment'
  | 'triage-wait'
  | 'triage'
  | 'doctor-wait'
  | 'consultation'
  | 'laboratory'
  | 'pharmacy'
  | 'complete';

// ── Billing ─────────────────────────────────────────────
export interface Bill {
  id: string;
  date: string;
  items: BillItem[];
  insuranceContribution: number;
  patientAmount: number;
  totalAmount: number;
  status: BillStatus;
  paymentMethod?: PaymentMethod;
}

export interface BillItem {
  description: string;
  amount: number;
  category: string;
}

export type BillStatus = 'unpaid' | 'pending' | 'paid' | 'overdue' | 'partial';
export type PaymentMethod = 'mtn-momo' | 'airtel-money' | 'card' | 'insurance' | 'hospital';
export type PaymentStatus = 'initial' | 'sent' | 'waiting' | 'successful' | 'declined' | 'timed-out' | 'failed' | 'retry';

// ── Insurance ───────────────────────────────────────────
export interface InsuranceInfo {
  id: string;
  provider: string;
  memberNumber: string;
  status: 'active' | 'expired' | 'pending';
  expiryDate: string;
  coverageType: string;
}

// ── Family ──────────────────────────────────────────────
export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  avatarUrl?: string;
  accessLevel: FamilyAccessLevel;
  patientId?: string;
}

export interface FamilyAccessLevel {
  appointments: boolean;
  records: boolean;
  results: boolean;
  medication: boolean;
  messages: boolean;
  billing: boolean;
  emergency: boolean;
}

// ── Message ─────────────────────────────────────────────
export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'patient' | 'doctor' | 'nurse' | 'pharmacy' | 'lab' | 'billing' | 'system';
  content: string;
  timestamp: string;
  isRead: boolean;
  attachments?: MessageAttachment[];
}

export interface MessageAttachment {
  id: string;
  type: 'image' | 'document' | 'lab-result';
  name: string;
  url: string;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantRole: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

// ── Notification ────────────────────────────────────────
export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  timestamp: string;
  isRead: boolean;
  data?: Record<string, string>;
}

export type NotificationType =
  | 'appointment'
  | 'medication'
  | 'lab-result'
  | 'critical-result'
  | 'payment'
  | 'message'
  | 'journey'
  | 'emergency'
  | 'system';

// ── Specialty ───────────────────────────────────────────
export interface Specialty {
  id: string;
  name: string;
  description: string;
  icon: string;
  doctorCount: number;
}

// ── Vitals ──────────────────────────────────────────────
export interface Vitals {
  bloodPressure: { systolic: number; diastolic: number };
  heartRate: number;
  bloodGlucose?: number;
  temperature?: number;
  oxygenSaturation?: number;
  lastUpdated: string;
}

// ── Auth ────────────────────────────────────────────────
export interface AuthState {
  isAuthenticated: boolean;
  isFirstLaunch: boolean;
  hasCompletedOnboarding: boolean;
  token?: string;
  patient?: Patient;
}

export type AuthMethod = 'phone' | 'email' | 'patient-number';
