import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, LayoutGrid, List, Search, X } from 'lucide-react';
import type { RecruitmentStatus } from '../types';
import { STATUS_CONFIG } from '../constants';
import { useCandidates } from '../hooks/useCandidates';
import { useFilters } from '../hooks/useFilters';
import { CandidateList } from '../components/candidates/CandidateList';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Button } from '../components/ui/Button';

export function CandidatesPage() {
  const navigate = useNavigate();
  const { candidates, removeCandidate } = useCandidates();
  const { filters, filtered, updateFilters, resetFilters } = useFilters(candidates);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [deleting, setDeleting] = useState<string | null>(null);

  const hasActiveFilters = filters.search || filters.status !== 'all' || filters.interviewScheduled !== 'all';

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">מועמדים</h1>
          <p className="text-sm text-slate-500 mt-0.5">{filtered.length} מועמדים{candidates.length !== filtered.length ? ` מתוך ${candidates.length}` : ''}</p>
        </div>
        <Button onClick={() => navigate('/candidates/new')}>
          <Plus size={16} /> הוסף מועמד
        </Button>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-5 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 flex-1 min-w-48 bg-slate-50 rounded-lg px-3 border border-slate-200">
          <Search size={15} className="text-slate-400 flex-shrink-0" />
          <input
            className="flex-1 py-2 text-sm bg-transparent focus:outline-none"
            placeholder="חיפוש לפי שם, טלפון, תפקיד..."
            value={filters.search}
            onChange={e => updateFilters({ search: e.target.value })}
          />
        </div>

        <select
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={filters.status}
          onChange={e => updateFilters({ status: e.target.value as RecruitmentStatus | 'all' })}
        >
          <option value="all">כל הסטטוסים</option>
          {(Object.entries(STATUS_CONFIG) as [RecruitmentStatus, typeof STATUS_CONFIG[RecruitmentStatus]][])
            .sort((a, b) => a[1].order - b[1].order)
            .map(([v, cfg]) => <option key={v} value={v}>{cfg.label}</option>)}
        </select>

        <select
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={filters.interviewScheduled}
          onChange={e => updateFilters({ interviewScheduled: e.target.value as 'all' | 'yes' | 'no' })}
        >
          <option value="all">כל הראיונות</option>
          <option value="yes">ראיון מתוכנן</option>
          <option value="no">ללא ראיון</option>
        </select>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="text-slate-500">
            <X size={14} /> נקה
          </Button>
        )}

        <div className="flex items-center gap-1 border border-slate-200 rounded-lg p-1 bg-slate-50 mr-auto">
          <button
            className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
            onClick={() => setViewMode('grid')} title="תצוגת כרטיסים"
          >
            <LayoutGrid size={16} />
          </button>
          <button
            className={`p-1.5 rounded ${viewMode === 'table' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
            onClick={() => setViewMode('table')} title="תצוגת טבלה"
          >
            <List size={16} />
          </button>
        </div>
      </div>

      <CandidateList candidates={filtered} viewMode={viewMode} onDelete={(id) => setDeleting(id)} />

      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => { if (deleting) removeCandidate(deleting); }}
        title="מחיקת מועמד"
        message="האם למחוק את המועמד? כל המידע, כולל שיחות וקורות חיים, יימחק לצמיתות."
      />
    </div>
  );
}
