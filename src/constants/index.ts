import type { RecruitmentStatus, Currency, CallType } from '../types';

export const STATUS_CONFIG: Record<RecruitmentStatus, {
  label: string;
  color: string;
  bgColor: string;
  textColor: string;
  order: number;
}> = {
  submitted_cv: {
    label: 'שלח קורות חיים',
    color: 'blue',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
    order: 1,
  },
  passed_phone_interview: {
    label: 'עבר ראיון טלפוני',
    color: 'amber',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-700',
    order: 2,
  },
  passed_manager_interview: {
    label: 'עבר ראיון מנהל',
    color: 'violet',
    bgColor: 'bg-violet-100',
    textColor: 'text-violet-700',
    order: 3,
  },
  hired: {
    label: 'גויס',
    color: 'emerald',
    bgColor: 'bg-emerald-100',
    textColor: 'text-emerald-700',
    order: 4,
  },
};

export const CALL_TYPE_LABELS: Record<CallType, string> = {
  phone: 'שיחת טלפון',
  video: 'שיחת וידאו',
  in_person: 'פגישה פנים אל פנים',
  email: 'אימייל',
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  ILS: '₪',
  USD: '$',
  EUR: '€',
};

export const STORAGE_KEY = 'recruitment_crm_v1';
export const MAX_CV_SIZE_BYTES = 3 * 1024 * 1024;

export const ACCEPTED_CV_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
