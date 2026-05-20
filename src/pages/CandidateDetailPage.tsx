import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, Edit, Trash2, Phone, Mail, MapPin, Link, FileText, MessageSquare, Calendar, User } from 'lucide-react';
import type { RecruitmentStatus } from '../types';
import { STATUS_CONFIG, CURRENCY_SYMBOLS } from '../constants';
import { useCandidates } from '../hooks/useCandidates';
import { StatusBadge } from '../components/candidates/StatusBadge';
import { CVUploader } from '../components/candidates/CVUploader';
import { CallLogForm } from '../components/calls/CallLogForm';
import { CallLogList } from '../components/calls/CallLogList';
import { InterviewScheduler } from '../components/interviews/InterviewScheduler';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';

const TABS = [
  { id: 'profile', label: 'פרופיל', icon: User },
  { id: 'cv', label: 'קורות חיים', icon: FileText },
  { id: 'calls', label: 'שיחות', icon: MessageSquare },
  { id: 'interview', label: 'ראיון', icon: Calendar },
];

export function CandidateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getCandidate, updateCandidate, removeCandidate, addCallLog, updateCallLog, removeCallLog, saveInterview } = useCandidates();
  const [tab, setTab] = useState('profile');
  const [showDelete, setShowDelete] = useState(false);

  const candidate = id ? getCandidate(id) : undefined;

  if (!candidate) {
    return (
      <div className="p-6 text-center text-slate-500">
        <p className="mb-4">המועמד לא נמצא.</p>
        <Button variant="secondary" onClick={() => navigate('/candidates')}>חזרה לרשימה</Button>
      </div>
    );
  }

  const sym = CURRENCY_SYMBOLS[candidate.salaryRange.currency];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <button onClick={() => navigate('/candidates')} className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-2">
            <ChevronRight size={16} /> כל המועמדים
          </button>
          <h1 className="text-2xl font-bold text-slate-900">{candidate.firstName} {candidate.lastName}</h1>
          <p className="text-slate-500 text-sm mt-0.5">{candidate.appliedPosition}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => navigate(`/candidates/${id}/edit`)}>
            <Edit size={14} /> ערוך
          </Button>
          <Button variant="danger" size="sm" onClick={() => setShowDelete(true)}>
            <Trash2 size={14} />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-5 gap-1">
        {TABS.map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${
                tab === t.id
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <Icon size={15} />
              {t.label}
              {t.id === 'calls' && candidate.callLogs.length > 0 && (
                <span className="bg-slate-200 text-slate-600 text-xs px-1.5 py-0.5 rounded-full">{candidate.callLogs.length}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Profile Tab */}
      {tab === 'profile' && (
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">פרטי קשר</h3>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 text-sm">
                <Phone size={15} className="text-slate-400 flex-shrink-0" />
                <a href={`tel:${candidate.phone}`} className="text-slate-700 hover:text-indigo-600">{candidate.phone}</a>
              </div>
              {candidate.email && (
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={15} className="text-slate-400 flex-shrink-0" />
                  <a href={`mailto:${candidate.email}`} className="text-slate-700 hover:text-indigo-600">{candidate.email}</a>
                </div>
              )}
              {candidate.city && (
                <div className="flex items-center gap-3 text-sm">
                  <MapPin size={15} className="text-slate-400 flex-shrink-0" />
                  <span className="text-slate-700">{candidate.city}</span>
                </div>
              )}
              {candidate.linkedin && (
                <div className="flex items-center gap-3 text-sm">
                  <Link size={15} className="text-slate-400 flex-shrink-0" />
                  <a href={`https://${candidate.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">{candidate.linkedin}</a>
                </div>
              )}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">פרטי משרה</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">תפקיד</span>
                <span className="text-sm font-medium text-slate-800">{candidate.appliedPosition}</span>
              </div>
              {candidate.department && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">מחלקה</span>
                  <span className="text-sm font-medium text-slate-800">{candidate.department}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">טווח שכר</span>
                <span className="text-sm font-medium text-slate-800">
                  {sym}{candidate.salaryRange.min.toLocaleString()} – {sym}{candidate.salaryRange.max.toLocaleString()}
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">סטטוס בתהליך</h3>
            <div className="flex items-center justify-between">
              <StatusBadge status={candidate.status} />
              <select
                className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={candidate.status}
                onChange={e => updateCandidate(candidate.id, { status: e.target.value as RecruitmentStatus })}
              >
                {(Object.entries(STATUS_CONFIG) as [RecruitmentStatus, typeof STATUS_CONFIG[RecruitmentStatus]][])
                  .sort((a, b) => a[1].order - b[1].order)
                  .map(([v, cfg]) => <option key={v} value={v}>{cfg.label}</option>)}
              </select>
            </div>
          </Card>

          {candidate.notes && (
            <Card className="p-5">
              <h3 className="text-sm font-semibold text-slate-700 mb-2">הערות</h3>
              <p className="text-sm text-slate-600 whitespace-pre-wrap">{candidate.notes}</p>
            </Card>
          )}
        </div>
      )}

      {/* CV Tab */}
      {tab === 'cv' && (
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">קורות חיים</h3>
          <CVUploader
            cvFile={candidate.cvFile}
            onChange={cvFile => updateCandidate(candidate.id, { cvFile })}
          />
        </Card>
      )}

      {/* Calls Tab */}
      {tab === 'calls' && (
        <div className="space-y-4">
          <CallLogForm onSubmit={data => addCallLog(candidate.id, data)} />
          <CallLogList
            logs={candidate.callLogs}
            onUpdate={log => updateCallLog(candidate.id, log)}
            onDelete={logId => removeCallLog(candidate.id, logId)}
          />
        </div>
      )}

      {/* Interview Tab */}
      {tab === 'interview' && (
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">ניהול ראיונות</h3>
          <InterviewScheduler
            interviews={candidate.interviews}
            candidateId={candidate.id}
            onSave={interview => saveInterview(candidate.id, interview)}
          />
        </Card>
      )}

      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={() => { removeCandidate(candidate.id); navigate('/candidates'); }}
        title="מחיקת מועמד"
        message={`האם למחוק את ${candidate.firstName} ${candidate.lastName}? כל המידע יימחק לצמיתות.`}
      />
    </div>
  );
}
