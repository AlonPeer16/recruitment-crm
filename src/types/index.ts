export type RecruitmentStatus =
  | 'submitted_cv'
  | 'passed_phone_interview'
  | 'passed_manager_interview'
  | 'hired';

export type CallType = 'phone' | 'video' | 'in_person' | 'email';

export type Currency = 'ILS' | 'USD' | 'EUR';

export interface SalaryRange {
  min: number;
  max: number;
  currency: Currency;
}

export interface CVFile {
  id: string;
  originalName: string;
  dataUrl: string;
  mimeType: string;
  uploadedAt: string;
  sizeBytes: number;
}

export interface CallLog {
  id: string;
  candidateId: string;
  type: CallType;
  date: string;
  duration?: number;
  summary: string;
  outcome?: string;
  createdAt: string;
}

export interface Interview {
  id: string;
  candidateId: string;
  scheduledAt: string;
  interviewerName?: string;
  location?: string;
  notes?: string;
  completed: boolean;
  createdAt: string;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city?: string;
  linkedin?: string;
  appliedPosition: string;
  department?: string;
  salaryRange: SalaryRange;
  status: RecruitmentStatus;
  interviewScheduled: boolean;
  cvFile?: CVFile;
  callLogs: CallLog[];
  interviews: Interview[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FilterState {
  search: string;
  status: RecruitmentStatus | 'all';
  interviewScheduled: 'all' | 'yes' | 'no';
}

export interface DashboardStats {
  total: number;
  byStatus: Record<RecruitmentStatus, number>;
  interviewsScheduled: number;
  recentlyAdded: number;
}
