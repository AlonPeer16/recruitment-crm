import { useState, useMemo } from 'react';
import type { Candidate, FilterState } from '../types';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  status: 'all',
  interviewScheduled: 'all',
};

export function useFilters(candidates: Candidate[]) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const updateFilters = (partial: Partial<FilterState>) =>
    setFilters(prev => ({ ...prev, ...partial }));

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    return candidates.filter(c => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          c.firstName.toLowerCase().includes(q) ||
          c.lastName.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.includes(q) ||
          c.appliedPosition.toLowerCase().includes(q) ||
          (c.city?.toLowerCase().includes(q) ?? false);
        if (!match) return false;
      }
      if (filters.status !== 'all' && c.status !== filters.status) return false;
      if (filters.interviewScheduled === 'yes' && !c.interviewScheduled) return false;
      if (filters.interviewScheduled === 'no' && c.interviewScheduled) return false;
      return true;
    });
  }, [candidates, filters]);

  return { filters, filtered, updateFilters, resetFilters };
}
