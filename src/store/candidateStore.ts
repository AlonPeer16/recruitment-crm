import { loadCandidates, saveCandidates } from '../utils/localStorage';
import type { Candidate, CallLog, Interview } from '../types';

export function getAllCandidates(): Candidate[] {
  return loadCandidates();
}

export function getCandidateById(id: string): Candidate | undefined {
  return loadCandidates().find(c => c.id === id);
}

export function saveCandidate(candidate: Candidate): void {
  const all = loadCandidates();
  const idx = all.findIndex(c => c.id === candidate.id);
  if (idx >= 0) {
    all[idx] = candidate;
  } else {
    all.push(candidate);
  }
  saveCandidates(all);
}

export function deleteCandidate(id: string): void {
  saveCandidates(loadCandidates().filter(c => c.id !== id));
}

export function addCallLog(
  candidateId: string,
  data: Omit<CallLog, 'id' | 'candidateId' | 'createdAt'>
): CallLog {
  const log: CallLog = {
    ...data,
    id: crypto.randomUUID(),
    candidateId,
    createdAt: new Date().toISOString(),
  };
  const all = loadCandidates();
  const candidate = all.find(c => c.id === candidateId);
  if (candidate) {
    candidate.callLogs = [log, ...candidate.callLogs];
    candidate.updatedAt = new Date().toISOString();
    saveCandidates(all);
  }
  return log;
}

export function updateCallLog(candidateId: string, updated: CallLog): void {
  const all = loadCandidates();
  const candidate = all.find(c => c.id === candidateId);
  if (candidate) {
    candidate.callLogs = candidate.callLogs.map(l => l.id === updated.id ? updated : l);
    candidate.updatedAt = new Date().toISOString();
    saveCandidates(all);
  }
}

export function deleteCallLog(candidateId: string, logId: string): void {
  const all = loadCandidates();
  const candidate = all.find(c => c.id === candidateId);
  if (candidate) {
    candidate.callLogs = candidate.callLogs.filter(l => l.id !== logId);
    candidate.updatedAt = new Date().toISOString();
    saveCandidates(all);
  }
}

export function saveInterview(candidateId: string, interview: Interview): void {
  const all = loadCandidates();
  const candidate = all.find(c => c.id === candidateId);
  if (candidate) {
    const idx = candidate.interviews.findIndex(i => i.id === interview.id);
    if (idx >= 0) {
      candidate.interviews[idx] = interview;
    } else {
      candidate.interviews.push(interview);
    }
    candidate.interviewScheduled = candidate.interviews.some(i => !i.completed);
    candidate.updatedAt = new Date().toISOString();
    saveCandidates(all);
  }
}
