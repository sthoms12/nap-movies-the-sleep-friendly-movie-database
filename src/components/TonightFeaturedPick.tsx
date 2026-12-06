import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Moon, Play, SlidersHorizontal } from 'lucide-react';
import type { Movie } from '@shared/types';
import { recordNightlyPick } from '@/lib/last-pick';
import { movieDistinctiveTags, moviePath } from '@/lib/movie-slug';
import { formatNightlyDateLabel, getLocalDateKey, getNightlyPick } from '@/lib/nightly-pick';
import { getAmazonWatchUrl } from '@/lib/watch-links';

interface TonightFeaturedPickProps {
  movies: Movie[];
  onLoadInMatcher?: (movie: Movie) => void;
}

export function TonightFeaturedPick({ movies, onLoadInMatcher }: TonightFeaturedPickProps) {
  const [dateKey, setDateKey] = useState<string | null>(null);

  useEffect(() => {
    setDateKey(getLocalDateKey());
  }, []);

  const featured = useMemo(() => {
    if (movies.length === 0) return null;
    if (!dateKey) return movies[0] ?? null;
    return getNightlyPick(movies, dateKey);
  }, [dateKey, movies]);

  if (!featured) return null;

  const traits = movieDistinctiveTags(featured);
  const dateLabel = dateKey ? formatNightlyDateLabel(dateKey) : null;

  return (
    <section
      aria-labelledby="tonight-featured-heading"
      className="mb-10 border border-primary/30 bg-black/30 p-6 md:p-7"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-primary">
            <Moon className="h-3.5 w-3.5" />
            <span>Tonight&apos;s Featured Pick</span>
            {dateLabel ? (
              <span className="inline-flex items-center gap-1 border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                <Calendar className="h-3 w-3" /> {dateLabel}
              </span>
            ) : null}
          </div>

          <div>
            <h2 id="tonight-featured-heading" className="text-2xl font-black uppercase leading-tight tracking-tight text-white md:text-3xl">
              <Link to={moviePath(featured)} className="hover:text-retro-accent hover:underline hover:underline-offset-4">
                {featured.title}
              </Link>
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold uppercase tracking-[0.14em] text-retro-text/80">
              <span>{featured.year}</span>
              {featured.duration ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {featured.duration} min
                </span>
              ) : null}
              <span className="text-retro-accent">Nap Index {featured.napIndex}/10</span>
              <span className="text-retro-text/60">Rotates nightly at midnight</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {traits.map((tag) => (
              <span
                key={tag}
                className="border border-retro-muted/40 bg-black/20 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-retro-text/90"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5 md:flex-col md:items-stretch">
          <a
            href={getAmazonWatchUrl(featured)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() => recordNightlyPick(featured.id)}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 border border-retro-accent bg-retro-accent/20 px-4 py-2 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-retro-accent/30"
          >
            <Play className="h-3.5 w-3.5" /> Watch on Prime
          </a>
          <div className="flex flex-wrap gap-2">
            <Link
              to={moviePath(featured)}
              className="inline-flex min-h-[38px] flex-1 items-center justify-center border border-white/20 bg-black/20 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-retro-text transition-colors hover:border-retro-accent/60 hover:text-retro-accent"
            >
              Details &amp; Votes
            </Link>
            {onLoadInMatcher ? (
              <button
                type="button"
                onClick={() => {
                  recordNightlyPick(featured.id);
                  onLoadInMatcher(featured);
                }}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-primary transition-colors hover:bg-primary/20 hover:text-white"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" /> In Matcher
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
