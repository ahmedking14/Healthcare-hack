export type PriorityBucket = "Urgent" | "Today" | "Routine" | "FYI";
export type InboxStatus = "new" | "in_progress" | "delegated" | "snoozed" | "resolved" | "converted";
export type UserRole = "clinician" | "support" | "lead";
export type AgendaStatus = "suggested" | "accepted" | "edited" | "rejected";
export type SignOffStatus = "pending" | "approved" | "rejected";
export type AuditEventType =
  | "priority_assigned"
  | "inbox_action"
  | "agenda_suggested"
  | "agenda_decision"
  | "prep_task_completed"
  | "auto_filled"
  | "hidden_note_surfaced"
  | "guideline_nudge"
  | "sign_off"
  | "manual_edit"
  | "delegated"
  | "care_plan_suggested"
  | "care_plan_decision"
  | "mock_action_executed"
  | "checkin_received"
  | "form_decision";

export type CarePlanActionType = "referral" | "lab" | "follow_up" | "medication" | "screening";
export type CarePlanStatus = "suggested" | "approved" | "rejected" | "executed";
export type MockActionType = "referral" | "lab" | "follow_up";
export type CheckInItemStatus = "pending" | "confirmed" | "declined";

export type ClinicalEventType =
  | "admission"
  | "ed_visit"
  | "specialist_note"
  | "medication_change"
  | "abnormal_lab"
  | "referral"
  | "missed_task"
  | "patient_message";

export interface Patient {
  id: string;
  name: string;
  dob: string;
  sex: "M" | "F";
  primaryConditions: string[];
  riskFlags: string[];
  caregivers?: string[];
  mrn: string;
}

export interface InboxItem {
  id: string;
  patientId: string;
  senderType: "patient" | "caregiver" | "lab" | "specialist" | "system";
  subject: string;
  body: string;
  receivedAt: string;
  threadType: string;
  linkedEvents: string[];
  linkedLabs: string[];
  linkedTasks: string[];
  predictedPriority: PriorityBucket;
  priorityScore: number;
  predictedReasons: string[];
  suggestedAction: string;
  suggestedOwner: string;
  estimatedEffort: string;
  owner: string;
  status: InboxStatus;
  confidence: number;
  reviewRequired: boolean;
}

export interface ClinicalEvent {
  id: string;
  patientId: string;
  type: ClinicalEventType;
  date: string;
  title: string;
  summary: string;
  sourceType: string;
  sourceReference: string;
  unresolved: boolean;
  relevanceNote?: string;
}

export interface LabResult {
  id: string;
  patientId: string;
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  date: string;
  abnormal: boolean;
}

export interface PrepAgendaItem {
  id: string;
  patientId: string;
  label: string;
  source: string;
  confidence: number;
  status: AgendaStatus;
  clinicianDecision?: "accept" | "edit" | "reject";
  editedLabel?: string;
}

export interface PrepChecklistItem {
  id: string;
  patientId: string;
  label: string;
  completed: boolean;
  completedBy?: string;
  completedAt?: string;
}

export interface PrepPacket {
  patientId: string;
  keyDiagnoses: string[];
  recentLabs: LabResult[];
  medications: string[];
  openReferrals: string[];
  specialistNotes: string[];
  careGaps: string[];
  suggestedQuestionnaire: string;
  missingItems: string[];
}

export interface HiddenNote {
  id: string;
  patientId: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  fullText: string;
  relevanceReason: string;
  revealed: boolean;
}

export interface GuidelineNudge {
  id: string;
  patientId: string;
  title: string;
  body: string;
  source: string;
  citation: string;
  confidence: number;
}

export interface UnresolvedLoop {
  id: string;
  patientId: string;
  type: string;
  description: string;
  dueDate?: string;
}

export interface AuditEvent {
  id: string;
  patientId: string;
  actorType: "system" | "ai" | "clinician" | "support";
  actorId: string;
  timestamp: string;
  eventType: AuditEventType;
  targetObject: string;
  beforeValue?: string;
  afterValue?: string;
  explanation: string;
  signOffRequired: boolean;
  signOffStatus: SignOffStatus;
  overrideReason?: string;
  sourceInputs?: string[];
  confidence?: number;
  modelActionType?: "inferred" | "summarized" | "auto-filled" | "recommended" | "delegated";
}

export interface SignOffItem {
  id: string;
  patientId: string;
  category: "agenda" | "auto_fill" | "guideline" | "follow_up";
  label: string;
  status: SignOffStatus;
  required: boolean;
  overview: string;
  sourceInputs: string[];
  aiSummary: string;
  confidence?: number;
}

export interface PriorityResult {
  score: number;
  label: PriorityBucket;
  reasons: string[];
  confidence: number;
  reviewRequired: boolean;
  suggestedAction: string;
  suggestedOwner: string;
  estimatedEffort: string;
}

export interface CarePlanAction {
  id: string;
  patientId: string;
  label: string;
  detail: string;
  type: CarePlanActionType;
  source: string;
  dueDate?: string;
  status: CarePlanStatus;
  confidence: number;
  rejectReason?: string;
}

export interface PatientCheckInItem {
  id: string;
  patientId: string;
  question: string;
  patientResponse: string;
  status: CheckInItemStatus;
  submittedAt: string;
}

export type FormStatus = "pending_review" | "approved" | "rejected" | "submitted";

export interface FilledForm {
  id: string;
  patientId: string;
  formCode: string;
  title: string;
  issuer: string;
  sourceUrl: string;
  blankPdf: string;
  filledPdf: string;
  triggerContext: string;
  status: FormStatus;
  rejectReason?: string;
  fieldCount: number;
  verifiedCount: number;
  unverifiedCount: number;
}

export interface CoveringBrief {
  patientId: string;
  coveringFor: string;
  visitReason: string;
  criticalPoints: string[];
  lastVisitSummary: string;
  openLoops: string[];
}
