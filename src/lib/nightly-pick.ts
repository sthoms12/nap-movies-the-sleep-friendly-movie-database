import type { Movie } from '@shared/types';

const EPOCH_UTC_MS = Date.UTC(2026, 0, 1);
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const PREFERRED_STRIDE = 17;

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKeyToUtcMs(dateKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  return Date.UTC(year, month, day);
}

/**
 * Deterministically picks one featured movie per local calendar date.
 * Uses a coprime stride so every movie in the archive rotates evenly
 * before repeating and consecutive nights vary in tone/ranking.
 */
export function getNightlyPick(movies: Movie[], dateKey: string): Movie | null {
  if (movies.length === 0) return null;
  const targetMs = parseDateKeyToUtcMs(dateKey);
  if (targetMs === null) return movies[0] ?? null;
  const dayOffset = Math.floor((targetMs - EPOCH_UTC_MS) / MS_PER_DAY);
  const stride = gcd(PREFERRED_STRIDE, movies.length) === 1 ? PREFERRED_STRIDE : 1;
  const rawIndex = (dayOffset * stride) % movies.length;
  const index = rawIndex < 0 ? rawIndex + movies.length : rawIndex;
  return movies[index] ?? movies[0] ?? null;
}

export function formatNightlyDateLabel(dateKey: string): string {
  const targetMs = parseDateKeyToUtcMs(dateKey);
  if (targetMs === null) return '';
  try {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(targetMs));
  } catch {
    return dateKey;
  }
}
