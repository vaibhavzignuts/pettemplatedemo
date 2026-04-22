// ─── Timeline Event Types (Discriminated Union) ───────────────────────────────

export type EventType = 'APPOINTMENT' | 'TASK' | 'FORM_SUBMISSION' | 'DOCUMENT';

export type EventStatus =
  | 'COMPLETED'
  | 'PENDING'
  | 'NO_SHOW'
  | 'CANCELLED'
  | 'IN_PROGRESS'
  | 'OVERDUE'
  | 'UPCOMING'
  | 'CHECKED_IN'
  | 'NOT_STARTED';

export interface EventActor {
  id: string;
  name?: string;
  role: 'VET' | 'PARENT' | 'STAFF' | 'SYSTEM';
}

export interface EventLink {
  kind: string;
  id: string;
  companionId: string;
  appointmentId?: string;
}

// ─── Appointment ─────────────────────────────────────────────────────────────

export interface AppointmentPayload {
  appointmentId: string;
  serviceName: string;
  specialityName: string;
  reason: string;
  leadName: string;
  supportStaffNames: string[];
  paymentStatus: 'PAID' | 'UNPAID' | 'PARTIAL';
}

export interface AppointmentEvent {
  id: string;
  type: 'APPOINTMENT';
  occurredAt: string;
  status: EventStatus;
  title: string;
  subtitle: string;
  summary: string;
  actor: EventActor;
  link: EventLink;
  source: 'APPOINTMENT';
  payload: AppointmentPayload;
}

// ─── Task ─────────────────────────────────────────────────────────────────────

export interface TaskPayload {
  taskId: string;
  taskType?: string;
  audience?: string;
  category?: string;
  dueAt?: string;
  dueDate?: string;
  assignedTo?: string;
  notes?: string;
  appointmentId?: string;
}

export interface TaskEvent {
  id: string;
  type: 'TASK';
  occurredAt: string;
  status: EventStatus;
  title: string;
  subtitle: string;
  summary: string;
  actor: EventActor;
  link: EventLink;
  source: 'TASK';
  payload: TaskPayload;
}

// ─── Form Submission ──────────────────────────────────────────────────────────

export interface FormSigning {
  required: boolean;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'NOT_STARTED';
  provider: string;
  documentId?: string;
  signer?: { email: string; role: string };
}

export interface FormSubmissionPayload {
  submissionId: string;
  formId: string;
  formVersion: number;
  formName: string;
  formCategory: string;
  appointmentId?: string;
  signing?: FormSigning;
  answers: Record<string, string>;
}

export interface FormSubmissionEvent {
  id: string;
  type: 'FORM_SUBMISSION';
  occurredAt: string;
  status: EventStatus;
  title: string;
  subtitle: string;
  summary: string;
  actor: EventActor;
  link: EventLink;
  source: 'FORM';
  payload: FormSubmissionPayload;
}

// ─── Document ─────────────────────────────────────────────────────────────────

export interface DocumentPayload {
  documentId: string;
  documentType?: string;
  category?: string;
  subcategory?: string;
  fileName?: string;
  fileUrl?: string;
  fileSize?: number;
  mimeType?: string;
  uploadedBy?: string;
  issueDate?: string;
  issuingBusinessName?: string;
  attachmentCount?: number;
  openable?: boolean;
}

export interface DocumentEvent {
  id: string;
  type: 'DOCUMENT';
  occurredAt: string;
  status: EventStatus;
  title: string;
  subtitle: string;
  summary: string;
  actor?: EventActor; // Optional - some documents don't have actor
  link: EventLink;
  source: 'DOCUMENT';
  payload: DocumentPayload;
}

// ─── Union ────────────────────────────────────────────────────────────────────

export type TimelineEvent =
  | AppointmentEvent
  | TaskEvent
  | FormSubmissionEvent
  | DocumentEvent;

// ─── Filter ───────────────────────────────────────────────────────────────────

export type TimelineFilter = 'ALL' | EventType;

export interface TimelineGroup {
  monthLabel: string;
  monthKey: string;
  events: TimelineEvent[];
}
