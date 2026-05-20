import { useNavigate } from 'react-router-dom';
import { Users, Trash2, Eye } from 'lucide-react';
import type { Candidate } from '../../types';
import { CURRENCY_SYMBOLS } from '../../constants';
import { StatusBadge } from './StatusBadge';
import { CandidateCard } from './CandidateCard';
import { EmptyState } from '../ui/EmptyState';
import { Button } from '../ui/Button';

interface Props {
  candidates: Candidate[];
  viewMode: 'grid' | 'table';
  onDelete: (id: string) => void;
}

export function CandidateList({ candidates, viewMode, onDelete }: Props) {
  const navigate = useNavigate();

  if (candidates.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="אין מועמדים"
        description="לא נמצאו מועמדים התואמים את הסינון. נסה לשנות את הפילטרים או הוסף מועמד חדש."
      />
    );
  }

  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {candidates.map(c => <CandidateCard key={c.id} candidate={c} onDelete={onDelete} />)}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="text-right px-4 py-3 font-medium text-slate-600">מועמד</th>
            <th className="text-right px-4 py-3 font-medium text-slate-600">תפקיד</th>
            <th className="text-right px-4 py-3 font-medium text-slate-600">סטטוס</th>
            <th className="text-right px-4 py-3 font-medium text-slate-600">טווח שכר</th>
            <th className="text-right px-4 py-3 font-medium text-slate-600">ראיון</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {candidates.map(c => {
            const sym = CURRENCY_SYMBOLS[c.salaryRange.currency];
            return (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-900">{c.firstName} {c.lastName}</p>
                    <p className="text-xs text-slate-500">{c.phone}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-700">{c.appliedPosition}</td>
                <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                  {sym}{c.salaryRange.min.toLocaleString()}–{sym}{c.salaryRange.max.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  {c.interviewScheduled
                    ? <span className="text-indigo-600 text-xs font-medium">✓ מתוכנן</span>
                    : <span className="text-slate-400 text-xs">—</span>}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 justify-end">
                    <Button size="sm" variant="ghost" onClick={() => navigate(`/candidates/${c.id}`)}>
                      <Eye size={14} />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50" onClick={() => onDelete(c.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
