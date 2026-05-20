import { useState } from 'react';
import { Calendar, MapPin, User, FileText, CheckCircle2 } from 'lucide-react';
import type { Interview } from '../../types';
import { Button } from '../ui/Button';

interface Props {
  interviews: Interview[];
  candidateId: string;
  onSave: (interview: Interview) => void;
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('he-IL', { dateStyle: 'long', timeStyle: 'short' });
}

export function InterviewScheduler({ interviews, candidateId, onSave }: Props) {
  const upcoming = interviews.filter(i => !i.completed);
  const past = interviews.filter(i => i.completed);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    scheduledAt: '',
    interviewerName: '',
    location: '',
    notes: '',
  });
  const [error, setError] = useState('');

  function handleSave() {
    if (!form.scheduledAt) { setError('יש לבחור תאריך ושעה לראיון'); return; }
    const interview: Interview = {
      id: crypto.randomUUID(),
      candidateId,
      scheduledAt: form.scheduledAt,
      interviewerName: form.interviewerName || undefined,
      location: form.location || undefined,
      notes: form.notes || undefined,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    onSave(interview);
    setForm({ scheduledAt: '', interviewerName: '', location: '', notes: '' });
    setError('');
    setShowForm(false);
  }

  function markCompleted(interview: Interview) {
    onSave({ ...interview, completed: true });
  }

  return (
    <div className="space-y-4">
      {upcoming.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">ראיון קרוב</p>
          {upcoming.map(i => (
            <div key={i.id} className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-indigo-800">
                    <Calendar size={15} />
                    {formatDateTime(i.scheduledAt)}
                  </div>
                  {i.interviewerName && (
                    <div className="flex items-center gap-2 text-xs text-indigo-700">
                      <User size={13} />{i.interviewerName}
                    </div>
                  )}
                  {i.location && (
                    <div className="flex items-center gap-2 text-xs text-indigo-700">
                      <MapPin size={13} />{i.location}
                    </div>
                  )}
                  {i.notes && (
                    <div className="flex items-center gap-2 text-xs text-indigo-700">
                      <FileText size={13} />{i.notes}
                    </div>
                  )}
                </div>
                <Button size="sm" variant="secondary" onClick={() => markCompleted(i)}>
                  <CheckCircle2 size={14} /> סמן כהושלם
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {past.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">ראיונות שהושלמו</p>
          <div className="space-y-2">
            {past.map(i => (
              <div key={i.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 opacity-70">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={15} className="text-emerald-500" />
                  {formatDateTime(i.scheduledAt)}
                  {i.interviewerName && <span className="text-slate-400">· {i.interviewerName}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!showForm ? (
        <Button variant="secondary" size="sm" onClick={() => setShowForm(true)}>
          <Calendar size={15} /> קבע ראיון חדש
        </Button>
      ) : (
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
          <p className="text-sm font-medium text-slate-700">קביעת ראיון</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-medium text-slate-600 block mb-1">תאריך ושעה *</label>
              <input type="datetime-local" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.scheduledAt} onChange={e => setForm(f => ({ ...f, scheduledAt: e.target.value }))} />
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">מראיין</label>
              <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="שם המראיין" value={form.interviewerName} onChange={e => setForm(f => ({ ...f, interviewerName: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">מיקום / קישור</label>
              <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder='Zoom / חדר ישיבות' value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-medium text-slate-600 block mb-1">הערות</label>
              <textarea rows={2} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <Button size="sm" variant="secondary" onClick={() => { setShowForm(false); setError(''); }}>ביטול</Button>
            <Button size="sm" onClick={handleSave}>קבע ראיון</Button>
          </div>
        </div>
      )}
    </div>
  );
}
