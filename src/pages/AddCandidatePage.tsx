import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import type { RecruitmentStatus, Currency } from '../types';
import { STATUS_CONFIG, CURRENCY_SYMBOLS } from '../constants';
import { useCandidates } from '../hooks/useCandidates';
import { CVUploader } from '../components/candidates/CVUploader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import type { CVFile } from '../types';

const STEPS = ['פרטים אישיים', 'פרטי משרה', 'קורות חיים והערות'];

interface FormData {
  firstName: string; lastName: string; email: string; phone: string;
  city: string; linkedin: string;
  appliedPosition: string; department: string;
  salaryMin: string; salaryMax: string; currency: Currency;
  status: RecruitmentStatus;
  cvFile?: CVFile;
  notes: string;
}

const DEFAULT: FormData = {
  firstName: '', lastName: '', email: '', phone: '',
  city: '', linkedin: '',
  appliedPosition: '', department: '',
  salaryMin: '', salaryMax: '', currency: 'ILS',
  status: 'submitted_cv',
  notes: '',
};

function validate(step: number, data: FormData): string {
  if (step === 0) {
    if (!data.firstName.trim()) return 'חובה למלא שם פרטי';
    if (!data.lastName.trim()) return 'חובה למלא שם משפחה';
    if (!data.phone.trim()) return 'חובה למלא מספר טלפון';
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return 'כתובת אימייל לא תקינה';
  }
  if (step === 1) {
    if (!data.appliedPosition.trim()) return 'חובה למלא שם תפקיד';
    if (!data.salaryMin || !data.salaryMax) return 'חובה למלא טווח שכר';
    if (+data.salaryMin > +data.salaryMax) return 'שכר מינימום חייב להיות נמוך משכר מקסימום';
  }
  return '';
}

export function AddCandidatePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addCandidate, updateCandidate, getCandidate } = useCandidates();

  const existing = id ? getCandidate(id) : undefined;
  const isEdit = !!existing;

  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [data, setData] = useState<FormData>(() => {
    if (existing) {
      return {
        firstName: existing.firstName, lastName: existing.lastName,
        email: existing.email, phone: existing.phone,
        city: existing.city ?? '', linkedin: existing.linkedin ?? '',
        appliedPosition: existing.appliedPosition, department: existing.department ?? '',
        salaryMin: String(existing.salaryRange.min), salaryMax: String(existing.salaryRange.max),
        currency: existing.salaryRange.currency, status: existing.status,
        cvFile: existing.cvFile, notes: existing.notes ?? '',
      };
    }
    return DEFAULT;
  });

  function set(field: keyof FormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setData(d => ({ ...d, [field]: e.target.value }));
  }

  function next() {
    const err = validate(step, data);
    if (err) { setError(err); return; }
    setError('');
    setStep(s => s + 1);
  }

  function submit() {
    const payload = {
      firstName: data.firstName.trim(), lastName: data.lastName.trim(),
      email: data.email.trim(), phone: data.phone.trim(),
      city: data.city.trim() || undefined, linkedin: data.linkedin.trim() || undefined,
      appliedPosition: data.appliedPosition.trim(), department: data.department.trim() || undefined,
      salaryRange: { min: +data.salaryMin, max: +data.salaryMax, currency: data.currency },
      status: data.status, interviewScheduled: existing?.interviewScheduled ?? false,
      cvFile: data.cvFile, notes: data.notes.trim() || undefined,
    };

    if (isEdit && id) {
      updateCandidate(id, payload);
      navigate(`/candidates/${id}`);
    } else {
      const c = addCandidate(payload);
      navigate(`/candidates/${c.id}`);
    }
  }

  const inputCls = "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-4">
          <ChevronRight size={16} /> חזרה
        </button>
        <h1 className="text-xl font-bold text-slate-900">{isEdit ? 'עריכת מועמד' : 'הוספת מועמד חדש'}</h1>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-6">
        {STEPS.map((label, i) => (
          <div key={i} className="flex items-center gap-2 flex-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
              i < step ? 'bg-indigo-600 text-white' : i === step ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
            }`}>
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`text-xs font-medium ${i === step ? 'text-indigo-600' : 'text-slate-500'}`}>{label}</span>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-indigo-400' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2 rounded-lg mb-4">{error}</div>}

        {step === 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1">שם פרטי *</label>
                <input className={inputCls} value={data.firstName} onChange={set('firstName')} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1">שם משפחה *</label>
                <input className={inputCls} value={data.lastName} onChange={set('lastName')} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">טלפון *</label>
              <input className={inputCls} type="tel" value={data.phone} onChange={set('phone')} placeholder="050-0000000" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">אימייל</label>
              <input className={inputCls} type="email" value={data.email} onChange={set('email')} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1">עיר</label>
                <input className={inputCls} value={data.city} onChange={set('city')} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1">LinkedIn</label>
                <input className={inputCls} value={data.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/..." />
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">תפקיד מבוקש *</label>
              <input className={inputCls} value={data.appliedPosition} onChange={set('appliedPosition')} placeholder="מהנדס תוכנה, מנהל מוצר..." />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">מחלקה</label>
              <input className={inputCls} value={data.department} onChange={set('department')} placeholder="הנדסה, שיווק, מכירות..." />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">טווח שכר *</label>
              <div className="flex gap-2 items-center">
                <select className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={data.currency} onChange={set('currency')}>
                  {(Object.entries(CURRENCY_SYMBOLS) as [Currency, string][]).map(([c, s]) => (
                    <option key={c} value={c}>{s} {c}</option>
                  ))}
                </select>
                <input className={inputCls} type="number" placeholder="מינימום" value={data.salaryMin} onChange={set('salaryMin')} />
                <span className="text-slate-500 text-sm">–</span>
                <input className={inputCls} type="number" placeholder="מקסימום" value={data.salaryMax} onChange={set('salaryMax')} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">סטטוס בתהליך</label>
              <select className={inputCls} value={data.status} onChange={set('status')}>
                {(Object.entries(STATUS_CONFIG) as [RecruitmentStatus, typeof STATUS_CONFIG[RecruitmentStatus]][])
                  .sort((a, b) => a[1].order - b[1].order)
                  .map(([v, cfg]) => (
                    <option key={v} value={v}>{cfg.label}</option>
                  ))}
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">קורות חיים</label>
              <CVUploader cvFile={data.cvFile} onChange={(f) => setData(d => ({ ...d, cvFile: f }))} />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">הערות</label>
              <textarea rows={4} className={inputCls + ' resize-none'} value={data.notes} onChange={set('notes')} placeholder="כל מידע נוסף על המועמד..." />
            </div>
          </div>
        )}

        <div className="flex justify-between mt-6 pt-4 border-t border-slate-200">
          <Button variant="secondary" onClick={step === 0 ? () => navigate(-1) : () => { setStep(s => s - 1); setError(''); }}>
            <ChevronRight size={16} /> {step === 0 ? 'ביטול' : 'הקודם'}
          </Button>
          {step < STEPS.length - 1
            ? <Button onClick={next}>הבא <ChevronLeft size={16} /></Button>
            : <Button onClick={submit}>{isEdit ? 'שמור שינויים' : 'הוסף מועמד'} <Check size={16} /></Button>
          }
        </div>
      </Card>
    </div>
  );
}
