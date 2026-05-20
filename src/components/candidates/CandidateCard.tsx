import { useNavigate } from 'react-router-dom';
import { Phone, Mail, MapPin, Calendar, Trash2, Edit } from 'lucide-react';
import type { Candidate } from '../../types';
import { CURRENCY_SYMBOLS } from '../../constants';
import { StatusBadge } from './StatusBadge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface Props {
  candidate: Candidate;
  onDelete: (id: string) => void;
}

const AVATAR_COLORS = [
  'bg-indigo-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500',
  'bg-rose-500', 'bg-sky-500', 'bg-teal-500', 'bg-orange-500',
];

function avatarColor(id: string) {
  const sum = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
}

export function CandidateCard({ candidate, onDelete }: Props) {
  const navigate = useNavigate();
  const sym = CURRENCY_SYMBOLS[candidate.salaryRange.currency];
  const initials = candidate.firstName[0] + candidate.lastName[0];

  return (
    <Card className="p-5 hover:shadow-md transition-shadow cursor-pointer group">
      <div onClick={() => navigate(`/candidates/${candidate.id}`)}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl ${avatarColor(candidate.id)} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
              {initials}
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm leading-tight">
                {candidate.firstName} {candidate.lastName}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{candidate.appliedPosition}</p>
            </div>
          </div>
          <StatusBadge status={candidate.status} />
        </div>

        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Phone size={13} />
            <span>{candidate.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Mail size={13} />
            <span className="truncate">{candidate.email}</span>
          </div>
          {candidate.city && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin size={13} />
              <span>{candidate.city}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-xs font-medium text-slate-700">
            {sym}{candidate.salaryRange.min.toLocaleString()}–{sym}{candidate.salaryRange.max.toLocaleString()}
          </span>
          {candidate.interviewScheduled && (
            <div className="flex items-center gap-1 text-xs text-indigo-600">
              <Calendar size={12} />
              <span>ראיון מתוכנן</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="ghost" className="flex-1 justify-center text-xs" onClick={(e) => { e.stopPropagation(); navigate(`/candidates/${candidate.id}/edit`); }}>
          <Edit size={13} /> ערוך
        </Button>
        <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50 px-2" onClick={(e) => { e.stopPropagation(); onDelete(candidate.id); }}>
          <Trash2 size={13} />
        </Button>
      </div>
    </Card>
  );
}
