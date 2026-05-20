import { STORAGE_KEY } from '../constants';
import type { Candidate } from '../types';

export function loadCandidates(): Candidate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Candidate[];
  } catch {
    return [];
  }
}

export function saveCandidates(candidates: Candidate[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
}
