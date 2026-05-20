import { useState } from 'react';
import { Phone, Video, Users, Mail, Pencil, Trash2, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import type { CallLog, CallType } from '../../types';
import { CALL_TYPE_LABELS } from '../../constants';
import { Button } from '../ui/Button';
import { ConfirmDialog } from '../ui/ConfirmDialog';

const TYPE_ICONS: Record<CallType, typeof Phone> = {
  phone: Phone, video: Video, in_person: Users, email: Mail,
};

interface EditFormProps {
  log: CallLog;
  onSave: (updated: CallLog) => void;
  onCancel: () => void;
}

function EditForm({ log, onSave, onCancel }: EditFormProps) {
  const [data, setData] = useState({ ...log });
  return (
    <div className="bg-slate-50 rounded-lg p-4 space-y-3 mt-2">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">תאריך</label>
          <input type="date" className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm" value={data.date} onChange={e => setData(d => ({ ...d, date: e.target.value }))} />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">סוג</label>
          <select className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm" value={data.type} onChange={e => setData(d => ({ ...d, type: e.target.value as CallType }))}>
            {(Object.entries(CALL_TYPE_LABELS) as [CallType, string][]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">משך (דקות)</label>
          <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm" value={data.duration ?? ''} onChange={e => setData(d => ({ ...d, duration: e.target.value ? +e.target.value : undefined }))} />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">תוצאה</label>
          <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm" value={data.outcome ?? ''} onChange={e => setData(d => ({ ...d, outcome: e.target.value }))} />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-slate-600 block mb-1">סיכום</label>
        <textarea rows={3} className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm resize-none" value={data.summary} onChange={e => setData(d => ({ ...d, summary: e.target.value }))} />
      </div>
      <div className="flex gap-2 justify-end">
        <Button size="sm" variant="secondary" onClick={onCancel}>ביטול</Button>
        <Button size="sm" onClick={() => onSave(data)}>שמור</Button>
      </div>
    </div>
  );
}

interface Props {
  logs: CallLog[];
  onUpdate: (log: CallLog) => void;
  onDelete: (logId: string) => void;
}

export function CallLogList({ logs, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  if (logs.length === 0) {
    return <p className="text-slate-400 text-sm text-center py-8">אין שיחות מתועדות עדיין</p>;
  }

  return (
    <div className="space-y-3">
      {logs.map(log => {
        const Icon = TYPE_ICONS[log.type];
        const isExpanded = expanded.has(log.id);
        return (
          <div key={log.id} className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="flex items-start gap-3 p-4 cursor-pointer hover:bg-slate-50" onClick={() => setExpanded(s => { const n = new Set(s); n.has(log.id) ? n.delete(log.id) : n.add(log.id); return n; })}>
              <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon size={15} className="text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-slate-800">{CALL_TYPE_LABELS[log.type]}</span>
                  <span className="text-xs text-slate-500">{new Date(log.date).toLocaleDateString('he-IL')}</span>
                  {log.duration && (
                    <span className="flex items-center gap-1 text-xs text-slate-500"><Clock size={11} />{log.duration} דק'</span>
                  )}
                </div>
                {log.outcome && <p className="text-xs text-indigo-600 mt-0.5 font-medium">{log.outcome}</p>}
                {!isExpanded && <p className="text-xs text-slate-500 mt-1 truncate">{log.summary}</p>}
              </div>
              <div className="flex items-center gap-1">
                <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); setEditing(log.id); }} title="ערוך">
                  <Pencil size={14} />
                </Button>
                <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50" onClick={(e) => { e.stopPropagation(); setDeleting(log.id); }} title="מחק">
                  <Trash2 size={14} />
                </Button>
                {isExpanded ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
              </div>
            </div>

            {isExpanded && editing !== log.id && (
              <div className="px-4 pb-4 text-sm text-slate-600 border-t border-slate-100 pt-3">{log.summary}</div>
            )}

            {editing === log.id && (
              <div className="px-4 pb-4">
                <EditForm log={log} onSave={(updated) => { onUpdate(updated); setEditing(null); }} onCancel={() => setEditing(null)} />
              </div>
            )}
          </div>
        );
      })}

      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => { if (deleting) onDelete(deleting); }}
        title="מחיקת שיחה"
        message="האם למחוק את רשומת השיחה? לא ניתן לשחזר פעולה זו."
      />
    </div>
  );
}
