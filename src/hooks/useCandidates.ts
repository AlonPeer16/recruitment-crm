import { useState, useCallback, useMemo } from 'react';
import type { Candidate, DashboardStats, CallLog, Interview } from '../types';
import { loadCandidates } from '../utils/localStorage';
import {
  saveCandidate,
  deleteCandidate,
  addCallLog as storeAddCallLog,
  updateCallLog as storeUpdateCallLog,
  deleteCallLog as storeDeleteCallLog,
  saveInterview as storeSaveInterview,
} from '../store/candidateStore';

function computeStats(candidates: Candidate[]): DashboardStats {
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return {
    total: candidates.length,
    byStatus: {
      submitted_cv: candidates.filter(c => c.status === 'submitted_cv').length,
      passed_phone_interview: candidates.filter(c => c.status === 'passed_phone_interview').length,
      passed_manager_interview: candidates.filter(c => c.status === 'passed_manager_interview').length,
      hired: candidates.filter(c => c.status === 'hired').length,
    },
    interviewsScheduled: candidates.filter(c => c.interviewScheduled).length,
    recentlyAdded: candidates.filter(c => new Date(c.createdAt).getTime() > weekAgo).length,
  };
}

export function useCandidates() {
  const [candidates, setCandidates] = useState<Candidate[]>(() => loadCandidates());

  const reload = useCallback(() => setCandidates(loadCandidates()), []);

  const addCandidate = useCallback(
    (data: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt' | 'callLogs' | 'interviews'>): Candidate => {
      const now = new Date().toISOString();
      const candidate: Candidate = { ...data, id: crypto.randomUUID(), callLogs: [], interviews: [], createdAt: now, updatedAt: now };
      saveCandidate(candidate);
      setCandidates(loadCandidates());
      return candidate;
    },
    []
  );

  const updateCandidate = useCallback((id: string, updates: Partial<Candidate>) => {
    const all = loadCandidates();
    const existing = all.find(c => c.id === id);
    if (!existing) return;
    saveCandidate({ ...existing, ...updates, updatedAt: new Date().toISOString() });
    setCandidates(loadCandidates());
  }, []);

  const removeCandidate = useCallback((id: string) => {
    deleteCandidate(id);
    setCandidates(loadCandidates());
  }, []);

  const getCandidate = useCallback((id: string) => candidates.find(c => c.id === id), [candidates]);

  const addCallLog = useCallback((candidateId: string, data: Omit<CallLog, 'id' | 'candidateId' | 'createdAt'>) => {
    const log = storeAddCallLog(candidateId, data);
    setCandidates(loadCandidates());
    return log;
  }, []);

  const updateCallLog = useCallback((candidateId: string, log: CallLog) => {
    storeUpdateCallLog(candidateId, log);
    setCandidates(loadCandidates());
  }, []);

  const removeCallLog = useCallback((candidateId: string, logId: string) => {
    storeDeleteCallLog(candidateId, logId);
    setCandidates(loadCandidates());
  }, []);

  const saveInterview = useCallback((candidateId: string, interview: Interview) => {
    storeSaveInterview(candidateId, interview);
    setCandidates(loadCandidates());
  }, []);

  const stats = useMemo(() => computeStats(candidates), [candidates]);

  return {
    candidates,
    addCandidate,
    updateCandidate,
    removeCandidate,
    getCandidate,
    addCallLog,
    updateCallLog,
    removeCallLog,
    saveInterview,
    reload,
    stats,
  };
}
