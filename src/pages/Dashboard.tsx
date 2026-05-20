import { useNavigate } from 'react-router-dom';
import { Users, UserCheck, Calendar, TrendingUp, ArrowLeft } from 'lucide-react';
import { useCandidates } from '../hooks/useCandidates';
import { STATUS_CONFIG, CURRENCY_SYMBOLS } from '../constants';
import { StatusBadge } from '../components/candidates/StatusBadge';
import { Card } from '../components/ui/Card';
import type { RecruitmentStatus } from '../types';

const PIPELINE_ORDER: RecruitmentStatus[] = [
  'submitted_cv', 'passed_phone_interview', 'passed_manager_interview', 'hired'
];

export function Dashboard() {
  const navigate = useNavigate();
  const { candidates, stats } = useCandidates();
  const recent = [...candidates].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  const statCards = [
    { label: 'סה"כ מועמדים', value: stats.total, icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'גויסו', value: stats.byStatus.hired, icon: UserCheck, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'ראיונות מתוכננים', value: stats.interviewsScheduled, icon: Calendar, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'הצטרפו השבוע', value: stats.recentlyAdded, icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
  ];

  const maxInStage = Math.max(...PIPELINE_ORDER.map(s => stats.byStatus[s]), 1);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">לוח בקרה</h1>
        <p className="text-sm text-slate-500 mt-0.5">סקירה כללית של תהליך הגיוס</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
            <p className="text-sm text-slate-500 mt-1">{label}</p>
          </Card>
        ))}
      </div>

      {/* Pipeline */}
      <Card className="p-5 mb-6">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">משפך גיוס</h2>
        <div className="space-y-3">
          {PIPELINE_ORDER.map(status => {
            const cfg = STATUS_CONFIG[status];
            const count = stats.byStatus[status];
            const pct = maxInStage > 0 ? (count / maxInStage) * 100 : 0;
            return (
              <div key={status} className="flex items-center gap-3">
                <div className="w-36 text-xs text-slate-600 font-medium flex-shrink-0 text-left">{cfg.label}</div>
                <div className="flex-1 bg-slate-100 rounded-full h-6 relative overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${cfg.bgColor}`}
                    style={{ width: `${Math.max(pct, count > 0 ? 5 : 0)}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-slate-700 w-6 text-left flex-shrink-0">{count}</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Recent candidates */}
      {recent.length > 0 && (
        <Card>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
            <h2 className="text-sm font-semibold text-slate-700">מועמדים אחרונים</h2>
            <button onClick={() => navigate('/candidates')} className="text-xs text-indigo-600 hover:underline flex items-center gap-1">
              כל המועמדים <ArrowLeft size={13} />
            </button>
          </div>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-100">
              {recent.map(c => {
                const sym = CURRENCY_SYMBOLS[c.salaryRange.currency];
                return (
                  <tr key={c.id} className="hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => navigate(`/candidates/${c.id}`)}>
                    <td className="px-5 py-3">
                      <p className="font-medium text-slate-800">{c.firstName} {c.lastName}</p>
                      <p className="text-xs text-slate-500">{c.appliedPosition}</p>
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                    <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">
                      {sym}{c.salaryRange.min.toLocaleString()}–{sym}{c.salaryRange.max.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">
                      {new Date(c.createdAt).toLocaleDateString('he-IL')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      {candidates.length === 0 && (
        <Card className="p-10 text-center">
          <p className="text-slate-500 mb-4">אין מועמדים במערכת עדיין.</p>
          <button onClick={() => navigate('/candidates/new')} className="text-indigo-600 text-sm font-medium hover:underline">הוסף מועמד ראשון</button>
        </Card>
      )}
    </div>
  );
}
