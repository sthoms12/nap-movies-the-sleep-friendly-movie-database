import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageSquare, Moon, TrendingUp } from 'lucide-react';
import type { Movie } from '@shared/types';
import { movieDistinctiveTags, moviePath } from '@/lib/movie-slug';
import { formatConsensusMentions } from '@/lib/consensus';
import { fetchTopVotes, type TopVoteItem } from '@/lib/votes';

interface CommunityPulseSectionProps {
  movies: Movie[];
  refreshToken?: number;
}

export function CommunityPulseSection({ movies, refreshToken = 0 }: CommunityPulseSectionProps) {
  const [liveItems, setLiveItems] = useState<TopVoteItem[]>([]);
  const [weeklyVoteCount, setWeeklyVoteCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    void fetchTopVotes().then((payload) => {
      if (!active || !payload) return;
      setLiveItems(payload.items);
      setWeeklyVoteCount(payload.weeklyVoteCount);
    });
    return () => {
      active = false;
    };
  }, [refreshToken]);

  const movieById = useMemo(() => new Map(movies.map((movie) => [movie.id, movie])), [movies]);

  const liveEntries = useMemo(() => {
    return liveItems
      .map((item) => {
        const movie = movieById.get(item.movieId);
        return movie ? { movie, worked: item.worked, comfort: item.comfort } : null;
      })
      .filter((entry): entry is { movie: Movie; worked: number; comfort: number } => entry !== null)
      .slice(0, 4);
  }, [liveItems, movieById]);

  const consensusFallback = useMemo(() => {
    return movies
      .filter((movie) => movie.consensus && movie.consensus.mentions > 0)
      .sort(
        (a, b) =>
          (b.consensus?.mentions ?? 0) - (a.consensus?.mentions ?? 0)
          || b.napIndex - a.napIndex
          || a.title.localeCompare(b.title),
      )
      .slice(0, 4);
  }, [movies]);

  const showingLive = liveEntries.length > 0;
  if (!showingLive && consensusFallback.length === 0) return null;

  return (
    <section
      aria-labelledby="community-pulse-heading"
      className="mb-12 border border-border bg-black/20 p-6"
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-retro-accent">
            {showingLive ? <TrendingUp className="h-3.5 w-3.5" /> : <MessageSquare className="h-3.5 w-3.5" />}
            {showingLive ? 'Community Bedtime Pulse' : 'Weekly Sleep Discussion Pulse'}
          </div>
          <h2 id="community-pulse-heading" className="text-xl font-black uppercase tracking-tight text-white">
            {showingLive ? 'Most voted quiet-night picks' : 'Most mentioned comfort rewatches this week'}
          </h2>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-retro-text/70">
          {showingLive
            ? weeklyVoteCount > 0
              ? `${weeklyVoteCount} community ${weeklyVoteCount === 1 ? 'vote' : 'votes'} this week · Official index stays owner-approved`
              : 'Live reader signals · Official index stays owner-approved'
            : 'Synced weekly from sleep & comfort discussions'}
        </p>
      </div>

      {showingLive ? (
        <div className="grid gap-3 md:grid-cols-2">
          {liveEntries.map(({ movie, worked, comfort }) => (
            <Link
              key={movie.id}
              to={moviePath(movie)}
              className="group flex flex-col justify-between gap-3 border border-retro-muted/30 bg-retro-card p-4 transition-colors hover:border-retro-accent/60"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-black uppercase tracking-tight text-white group-hover:text-retro-accent">
                  {movie.title}
                </h3>
                <span className="shrink-0 text-xs font-black tabular-nums text-retro-accent">
                  {movie.napIndex}/10
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-retro-text/75">
                  {movie.year} · {movieDistinctiveTags(movie).slice(0, 2).join(', ')}
                </span>
                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1 text-retro-accent">
                    <Moon className="h-3 w-3" /> {worked}
                  </span>
                  <span className="inline-flex items-center gap-1 text-primary">
                    <Heart className="h-3 w-3" /> {comfort}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {consensusFallback.map((movie) => (
            <Link
              key={movie.id}
              to={moviePath(movie)}
              className="group flex flex-col justify-between gap-2 border border-retro-muted/30 bg-retro-card p-4 transition-colors hover:border-retro-accent/60"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-black uppercase tracking-tight text-white group-hover:text-retro-accent">
                  {movie.title}
                </h3>
                <span className="shrink-0 text-xs font-black tabular-nums text-retro-accent">
                  {movie.napIndex}/10
                </span>
              </div>
              <p className="text-xs leading-5 text-retro-text/80">
                Mentioned in {formatConsensusMentions(movie.consensus?.mentions ?? 0, movie.consensus?.lastSynced)} recent sleep &amp; comfort discussions
                {movie.consensus?.vibes.length ? ` (${movie.consensus.vibes.join(', ')})` : ''}.
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
