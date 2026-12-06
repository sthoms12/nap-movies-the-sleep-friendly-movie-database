export type VoteKind = 'worked' | 'comfort';

export interface VoteCounts {
  worked: number;
  comfort: number;
}

export interface TopVoteItem {
  movieId: string;
  worked: number;
  comfort: number;
}

export interface TopVotesPayload {
  items: TopVoteItem[];
  weeklyVoteCount: number;
  available: boolean;
}

function voteStorageKey(movieId: string, kind: VoteKind): string {
  return `napmovies:vote:${movieId}:${kind}`;
}

export function readLocalVote(movieId: string, kind: VoteKind): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(voteStorageKey(movieId, kind)) === '1';
  } catch {
    return false;
  }
}

export function writeLocalVote(movieId: string, kind: VoteKind): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(voteStorageKey(movieId, kind), '1');
  } catch {
    // Ignore storage errors in private browsing modes.
  }
}

export function hasVotedAny(movieId: string): boolean {
  return readLocalVote(movieId, 'worked') || readLocalVote(movieId, 'comfort');
}

export async function fetchMovieVotes(movieId: string): Promise<VoteCounts | null> {
  try {
    const res = await fetch(`/api/votes?movieId=${encodeURIComponent(movieId)}`);
    if (!res.ok) return null;
    const data: unknown = await res.json();
    if (
      !data
      || typeof data !== 'object'
      || typeof (data as VoteCounts).worked !== 'number'
      || typeof (data as VoteCounts).comfort !== 'number'
    ) {
      return null;
    }
    return {
      worked: (data as VoteCounts).worked,
      comfort: (data as VoteCounts).comfort,
    };
  } catch {
    return null;
  }
}

export async function submitMovieVote(movieId: string, kind: VoteKind): Promise<VoteCounts | null> {
  try {
    const res = await fetch('/api/votes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ movieId, kind }),
    });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    writeLocalVote(movieId, kind);
    if (
      data
      && typeof data === 'object'
      && typeof (data as VoteCounts).worked === 'number'
      && typeof (data as VoteCounts).comfort === 'number'
    ) {
      return {
        worked: (data as VoteCounts).worked,
        comfort: (data as VoteCounts).comfort,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchTopVotes(): Promise<TopVotesPayload | null> {
  try {
    const res = await fetch('/api/votes/top', {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    if (!data || typeof data !== 'object') return null;
    const raw = data as Partial<TopVotesPayload>;
    if (!Array.isArray(raw.items)) return null;
    const items = raw.items.filter(
      (item): item is TopVoteItem =>
        Boolean(item)
        && typeof item.movieId === 'string'
        && typeof item.worked === 'number'
        && typeof item.comfort === 'number',
    );
    return {
      items,
      weeklyVoteCount: typeof raw.weeklyVoteCount === 'number' ? raw.weeklyVoteCount : 0,
      available: Boolean(raw.available),
    };
  } catch {
    return null;
  }
}
