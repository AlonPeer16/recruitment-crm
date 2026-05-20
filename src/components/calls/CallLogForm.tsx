import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { CallLog, CallType } from '../../types';
import { CALL_TYPE_LABELS } from '../../constants';
import { Button } from '../ui/Button';

interface Props {
  onSubmit: (data: Omit<CallLog, 'id' | 'candidateId' | 'createdAt'>) => void;
}

const DEFAULT: Omit<CallLog, 'id' | 'candidateId' | 'createdAt'> = {
  type: 'phone',
  date: new Date().toISOString().slice(0, 10),
  summary: '',
  outcome: '',
  duration: undefined,
};

export function CallLogForm({ onSubmit }: Props) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(DEFAULT);
  const [error, setError] = useState('');

  function handleSubmit() {
    if (!data.summary.trim()) { setError('חובה למלא סיכום שיחה'); return; }
    onSubmit({ ...data, outcome: data.outcome || undefined });
    setData(DEFAULT);
    setError('');
    setOpen(false);
  }

  if (!open) {
    return (
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
        <Plus size={15} /> הוסף שיחה
      </Button>
    );
  }

  return (
    <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
      <p className="text-sm font-medium text-slate-700">תיעוד שיחה חדשה</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">תאריך</label>
          <input type="date" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={data.date} onChange={e => setData(d => ({ ...d, date: e.target.value }))} />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">סוג שיחה</label>
          <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={data.type} onChange={e => setData(d => ({ ...d, type: e.target.value as CallType }))}>
            {(Object.entries(CALL_TYPE_LABELS) as [CallType, string][]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">משך (דקות)</label>
          <input type="number" min="1" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="לא חובה" value={data.duration ?? ''} onChange={e => setData(d => ({ ...d, duration: e.target.value ? +e.target.value : undefined }))} />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">תוצאה</label>
          <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="לא חובה" value={data.outcome ?? ''} onChange={e => setData(d => ({ ...d, outcome: e.target.value }))} />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-slate-600 block mb-1">סיכום *</label>
        <textarea rows={3} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="תאר את תוכן השיחה..." value={data.summary} onChange={e => setData(d => ({ ...d, summary: e.target.value }))} />
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>
      <div className="flex gap-2 justify-end">
        <Button size="sm" variant="secondary" onClick={() => { setOpen(false); setError(''); setData(DEFAULT); }}>ביטול</Button>
        <Button size="sm" onClick={handleSubmit}>שמור שיחה</Button>
      </div>
    </div>
  );
}
