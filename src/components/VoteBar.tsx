import { useCallback, useEffect, useState } from 'react';
import { Heart, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

type VoteKind = 'worked' | 'comfort';

interface VoteCounts {
  worked: number;
  comfort: number;
}

function storageKey(movieId: string, kind: VoteKind) {
  return `napmovies:vote:${movieId}:${kind}`;
}

function readLocalVote(movieId: string, kind: VoteKind): boolean {
  try {
    return window.localStorage.getItem(storageKey(movieId, kind)) === '1';
  } catch {
    return false;
  }
}

function writeLocalVote(movieId: string, kind: VoteKind) {
  try {
    window.localStorage.setItem(storageKey(movieId, kind), '1');
  } catch {
    // Ignore storage errors in private browsing modes.
  }
}

export function VoteBar({ movieId, movieTitle }: { movieId: string; movieTitle: string }) {
  const [counts, setCounts] = useState<VoteCounts | null>(null);
  const [voted, setVoted] = useState<{ worked: boolean; comfort: boolean }>({ worked: false, comfort: false });
  const [pending, setPending] = useState<VoteKind | null>(null);

  useEffect(() => {
    setVoted({
      worked: readLocalVote(movieId, 'worked'),
      comfort: readLocalVote(movieId, 'comfort'),
    });
    let active = true;
    fetch(`/api/votes?movieId=${encodeURIComponent(movieId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || typeof data.worked !== 'number' || typeof data.comfort !== 'number') return;
        setCounts({ worked: data.worked, comfort: data.comfort });
      })
      .catch(() => {
        // Keep UI interactive even if vote fetch fails offline.
      });
    return () => {
      active = false;
    };
  }, [movieId]);

  const submitVote = useCallback(async (kind: VoteKind) => {
    if (voted[kind] || pending) return;
    setPending(kind);
    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ movieId, kind }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.worked === 'number' && typeof data.comfort === 'number') {
          setCounts({ worked: data.worked, comfort: data.comfort });
        }
        writeLocalVote(movieId, kind);
        setVoted((prev) => ({ ...prev, [kind]: true }));
      }
    } catch {
      // Ignore transient network errors.
    } finally {
      setPending(null);
    }
  }, [movieId, pending, voted]);

  return (
    <section aria-label={`Community votes for ${movieTitle}`} className="mb-12 border border-border bg-black/20 p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-retro-accent">
          Did this movie work for your quiet night?
        </h2>
        <span className="text-[11px] text-retro-text/70">Advisory signal · official Nap Index stays owner-approved</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={voted.worked || pending !== null}
          aria-pressed={voted.worked}
          onClick={() => submitVote('worked')}
          className={cn(
            'inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-black uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-retro-accent',
            voted.worked
              ? 'border-retro-accent bg-retro-accent/20 text-retro-accent'
              : 'border-retro-muted/40 bg-black/30 text-retro-text hover:border-retro-accent/60 hover:text-retro-accent',
          )}
        >
          <Moon className="h-3.5 w-3.5" />
          <span>{voted.worked ? 'Worked for me' : 'Worked for me'}</span>
          {counts !== null ? <span className="tabular-nums text-retro-accent">({counts.worked})</span> : null}
        </button>
        <button
          type="button"
          disabled={voted.comfort || pending !== null}
          aria-pressed={voted.comfort}
          onClick={() => submitVote('comfort')}
          className={cn(
            'inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-black uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-retro-accent',
            voted.comfort
              ? 'border-primary bg-primary/20 text-primary'
              : 'border-retro-muted/40 bg-black/30 text-retro-text hover:border-primary/60 hover:text-primary',
          )}
        >
          <Heart className="h-3.5 w-3.5" />
          <span>Comfort pick</span>
          {counts !== null ? <span className="tabular-nums text-primary">({counts.comfort})</span> : null}
        </button>
      </div>
    </section>
  );
}
