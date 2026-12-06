import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, Moon, X } from 'lucide-react';
import type { Movie } from '@shared/types';
import { getPendingCheckIn, resolveCheckIn } from '@/lib/last-pick';
import { moviePath } from '@/lib/movie-slug';
import { submitMovieVote, type VoteKind } from '@/lib/votes';

interface LastNightCheckInProps {
  movies: Movie[];
  onVoted?: () => void;
}

export function LastNightCheckIn({ movies, onVoted }: LastNightCheckInProps) {
  const [pendingMovieId, setPendingMovieId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<VoteKind | null>(null);
  const [ratedKind, setRatedKind] = useState<VoteKind | null>(null);

  useEffect(() => {
    const pending = getPendingCheckIn();
    setPendingMovieId(pending ? pending.movieId : null);
  }, []);

  const movie = useMemo(
    () => (pendingMovieId ? movies.find((item) => item.id === pendingMovieId) ?? null : null),
    [movies, pendingMovieId],
  );

  const handleVote = useCallback(
    async (kind: VoteKind) => {
      if (!movie || submitting) return;
      setSubmitting(kind);
      try {
        await submitMovieVote(movie.id, kind);
        resolveCheckIn('rated');
        setRatedKind(kind);
        onVoted?.();
      } finally {
        setSubmitting(null);
      }
    },
    [movie, onVoted, submitting],
  );

  const handleDismiss = useCallback(() => {
    resolveCheckIn('dismissed');
    setPendingMovieId(null);
  }, []);

  if (!movie) return null;

  return (
    <aside
      aria-label="Last night movie check-in"
      className="mb-8 border border-retro-accent/40 bg-retro-accent/10 p-4 sm:p-5"
    >
      {ratedKind ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-retro-accent">
            <Check className="h-4 w-4 shrink-0" />
            <span>
              Thanks — your {ratedKind === 'worked' ? '“Worked for me”' : '“Comfort pick”'} signal for{' '}
              <Link to={moviePath(movie)} className="text-white underline underline-offset-4 hover:text-retro-accent">
                {movie.title}
              </Link>{' '}
              is in.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPendingMovieId(null)}
            aria-label="Close check-in confirmation"
            className="inline-flex min-h-[34px] items-center gap-1 border border-white/20 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-retro-text hover:border-retro-accent/60 hover:text-white"
          >
            <X className="h-3.5 w-3.5" /> Close
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-retro-accent">
              <Moon className="h-3.5 w-3.5" /> Quiet-Night Check-In
            </div>
            <p className="text-sm font-bold leading-snug text-white">
              How did{' '}
              <Link to={moviePath(movie)} className="text-retro-accent underline underline-offset-4 hover:text-white">
                {movie.title}
              </Link>{' '}
              work last night?
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={submitting !== null}
              onClick={() => handleVote('worked')}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-retro-accent bg-retro-accent/20 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-retro-accent/30 disabled:opacity-50"
            >
              <Moon className="h-3.5 w-3.5 text-retro-accent" /> Worked for me
            </button>
            <button
              type="button"
              disabled={submitting !== null}
              onClick={() => handleVote('comfort')}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-primary/50 bg-primary/15 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-primary transition-colors hover:bg-primary/25 hover:text-white disabled:opacity-50"
            >
              <Heart className="h-3.5 w-3.5" /> Comfort pick
            </button>
            <button
              type="button"
              disabled={submitting !== null}
              onClick={handleDismiss}
              aria-label="Dismiss check-in"
              className="inline-flex min-h-[38px] items-center gap-1 border border-white/20 bg-black/20 px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-retro-text/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <X className="h-3.5 w-3.5" /> Didn&apos;t watch
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
