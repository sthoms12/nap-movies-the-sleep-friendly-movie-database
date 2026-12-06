import { getLocalDateKey } from '@/lib/nightly-pick';
import { hasVotedAny } from '@/lib/votes';

export const LAST_PICK_STORAGE_KEY = 'napmovies_last_pick_v1';
export const CHECK_IN_MIN_ELAPSED_MS = 4 * 60 * 60 * 1000; // 4 hours

export type LastPickStatus = 'pending' | 'rated' | 'dismissed';

export interface LastPickRecord {
  movieId: string;
  pickedAt: string;
  status: LastPickStatus;
}

export function readLastPick(): LastPickRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_PICK_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const rec = parsed as Partial<LastPickRecord>;
    if (
      typeof rec.movieId !== 'string'
      || typeof rec.pickedAt !== 'string'
      || (rec.status !== 'pending' && rec.status !== 'rated' && rec.status !== 'dismissed')
    ) {
      return null;
    }
    return {
      movieId: rec.movieId,
      pickedAt: rec.pickedAt,
      status: rec.status,
    };
  } catch {
    return null;
  }
}

function writeLastPick(record: LastPickRecord): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAST_PICK_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota / private mode failures.
  }
}

export function recordNightlyPick(movieId: string, now: Date = new Date()): void {
  if (!movieId) return;
  writeLastPick({
    movieId,
    pickedAt: now.toISOString(),
    status: 'pending',
  });
}

export function isCheckInDue(record: LastPickRecord, now: Date = new Date()): boolean {
  if (record.status !== 'pending') return false;
  const pickedDate = new Date(record.pickedAt);
  if (Number.isNaN(pickedDate.getTime())) return false;
  const elapsedMs = now.getTime() - pickedDate.getTime();
  if (elapsedMs >= CHECK_IN_MIN_ELAPSED_MS) return true;
  return getLocalDateKey(pickedDate) < getLocalDateKey(now);
}

export function getPendingCheckIn(now: Date = new Date()): LastPickRecord | null {
  const record = readLastPick();
  if (!record) return null;
  if (!isCheckInDue(record, now)) return null;
  if (hasVotedAny(record.movieId)) return null;
  return record;
}

export function resolveCheckIn(status: 'rated' | 'dismissed'): void {
  const existing = readLastPick();
  if (!existing) return;
  writeLastPick({
    ...existing,
    status,
  });
}
