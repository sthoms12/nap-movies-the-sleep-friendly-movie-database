import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronRight, Clock, Disc3, ExternalLink, Film, MessageSquare, Moon, Play, ShieldCheck, Tv } from 'lucide-react';
import type { Movie } from '@shared/types';
import { Badge } from '@/components/ui/badge';
import { VoteBar } from '@/components/VoteBar';
import { QuietNightEssentials } from '@/components/QuietNightEssentials';
import { guides } from '@/content/guides';
import { readBundledMovies } from '@/lib/movie-data';
import { trackWatchLinkClick } from '@/lib/analytics';
import { formatConsensusMentions } from '@/lib/consensus';
import { recordNightlyPick } from '@/lib/last-pick';
import { movieDistinctiveTags, moviePath } from '@/lib/movie-slug';
import {
  getAmazonPhysicalUrl,
  getAmazonPrimeTrialUrl,
  getAmazonWatchUrl,
  getAppleTvWatchUrl,
  getJustWatchUrl,
} from '@/lib/watch-links';

function buildMovieFaq(movie: Movie, similarMovies: Movie[]) {
  const traits = movieDistinctiveTags(movie).join(', ');
  const runtimeAnswer = movie.duration
    ? `${movie.title} (${movie.year}) runs ${movie.duration} minutes${movie.duration >= 120 ? ', which meets NapMovies’ 2h+ runtime benchmark for drifting off without needing to pick a second film' : ''}.`
    : `Runtime details for ${movie.title} (${movie.year}) vary by edition.`;

  const streamingAnswer = movie.streaming?.length
    ? `As of the latest weekly streaming sync, ${movie.title} is listed on ${movie.streaming.join(', ')} in the US. Catalog availability rotates by region and month, so use the watch links above to confirm.`
    : `Streaming availability for ${movie.title} rotates across Netflix, Prime Video, Max, and other US services. NapMovies does not host or stream films, so check the Prime Video or JustWatch links above for current availability.`;

  const similarNames = similarMovies.slice(0, 3).map((item) => item.title);
  const similarAnswer = similarNames.length
    ? `Viewers who like ${movie.title} for quiet nights often pair it with ${similarNames.join(', ')}, which share similar pacing and atmosphere in the NapMovies archive.`
    : `Browse the full owner-approved NapMovies archive for other familiar, steady-paced films.`;

  return [
    {
      question: `Is ${movie.title} good to fall asleep to?`,
      answer: `${movie.title} (${movie.year}) holds an owner-approved Nap Index of ${movie.napIndex}/10. Catalog tags highlight ${traits}, making it a steady, low-stress quiet-night rewatch when you already know the story.`,
    },
    {
      question: `How long is ${movie.title}?`,
      answer: runtimeAnswer,
    },
    {
      question: `Where can I stream ${movie.title} tonight?`,
      answer: streamingAnswer,
    },
    {
      question: `What movies are similar to ${movie.title} to fall asleep to?`,
      answer: similarAnswer,
    },
  ];
}

function getSimilarMovies(movie: Movie, allMovies: Movie[], count = 4): Movie[] {
  const targetTags = new Set(movieDistinctiveTags(movie));
  return allMovies
    .filter((other) => other.id !== movie.id)
    .map((other) => {
      const overlap = movieDistinctiveTags(other).filter((tag) => targetTags.has(tag)).length;
      const scoreDiff = Math.abs(other.napIndex - movie.napIndex);
      return { other, overlap, scoreDiff };
    })
    .sort((a, b) => b.overlap - a.overlap || a.scoreDiff - b.scoreDiff || b.other.napIndex - a.other.napIndex || a.other.title.localeCompare(b.other.title))
    .slice(0, count)
    .map((entry) => entry.other);
}

export function MoviePage({ movie }: { movie: Movie }) {
  const allMovies = useMemo(() => readBundledMovies(), []);
  const similarMovies = useMemo(() => getSimilarMovies(movie, allMovies, 4), [movie, allMovies]);
  const featuredGuides = useMemo(
    () => guides.filter((guide) => guide.movieIds.includes(movie.id)),
    [movie.id],
  );
  const faq = useMemo(() => buildMovieFaq(movie, similarMovies), [movie, similarMovies]);
  const traits = movieDistinctiveTags(movie);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center text-[11px] font-black uppercase tracking-[0.16em] text-retro-text">
        <Link to="/" className="tap-target text-retro-accent underline underline-offset-4 hover:text-white">Archive</Link>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <span className="px-3">{movie.title}</span>
      </nav>

      <header className="mb-12 space-y-6">
        <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/10 px-3 py-3 text-[10px] font-black uppercase tracking-widest text-primary">
          <Moon className="h-3.5 w-3.5" /> Nap Index {movie.napIndex}/10 · {movie.year}
        </div>
        <h1 className="max-w-4xl text-4xl font-black uppercase leading-tight tracking-tight text-white md:text-5xl">
          {movie.title} ({movie.year})
        </h1>
        <p className="max-w-3xl border-l-2 border-retro-accent/50 pl-5 text-base font-bold leading-relaxed text-retro-text md:text-lg">
          {movie.title} earns a {movie.napIndex}/10 Nap Index in the owner-approved NapMovies archive, noted for {traits.join(', ')} and steady quiet-night rewatchability.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-[0.15em] text-retro-text/80">
          <span>Release: {movie.year}</span>
          {movie.duration ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> Runtime: {movie.duration} min
            </span>
          ) : null}
          <span>Owner-Approved Archive</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {movie.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="rounded-none border-retro-muted/40 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-retro-text/85"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </header>

      <section aria-labelledby="where-to-watch" className="mb-12 border border-retro-muted/25 bg-retro-card p-6 md:p-8">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="where-to-watch" className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
            <Tv className="h-4 w-4" /> Where to watch tonight
          </h2>
          <p className="text-[11px] font-bold uppercase tracking-wider text-retro-text/70">
            Affiliate links · No extra cost to you
          </p>
        </div>
        {movie.streaming?.length ? (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-retro-text/80">US Streaming:</span>
            {movie.streaming.map((provider) => (
              <Badge
                key={provider}
                variant="outline"
                className="rounded-none border-primary/30 bg-primary/5 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-primary"
              >
                {provider}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="mb-5 text-sm leading-6 text-retro-text">
            Stream, rent, or own {movie.title} below, or check JustWatch for current subscription availability in your region.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={getAmazonWatchUrl(movie)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() => {
              recordNightlyPick(movie.id);
              trackWatchLinkClick(movie.id, 'prime');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-retro-accent/50 bg-retro-accent/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-retro-accent transition-colors hover:bg-retro-accent/20 hover:text-white"
          >
            <Play className="h-3.5 w-3.5" /> Watch on Prime
          </a>
          <a
            href={getAppleTvWatchUrl(movie)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() => {
              recordNightlyPick(movie.id);
              trackWatchLinkClick(movie.id, 'apple_tv');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-primary transition-colors hover:bg-primary/20 hover:text-white"
          >
            <Play className="h-3.5 w-3.5" /> Rent on Apple TV
          </a>
          <a
            href={getAmazonPhysicalUrl(movie)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() => trackWatchLinkClick(movie.id, 'bluray')}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/20 bg-black/20 px-4 py-2 text-xs font-black uppercase tracking-wider text-retro-text transition-colors hover:border-retro-accent/60 hover:text-retro-accent"
          >
            <Disc3 className="h-3.5 w-3.5" /> Own on Blu-ray / 4K
          </a>
          <a
            href={getJustWatchUrl(movie)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => recordNightlyPick(movie.id)}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/20 bg-black/20 px-4 py-2 text-xs font-black uppercase tracking-wider text-retro-text transition-colors hover:border-retro-accent/60 hover:text-retro-accent"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Check JustWatch
          </a>
        </div>
        <p className="mt-4 border-t border-retro-muted/20 pt-3 text-xs leading-5 text-retro-text/80">
          Don&apos;t have Prime yet?{' '}
          <a
            href={getAmazonPrimeTrialUrl()}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() => trackWatchLinkClick(movie.id, 'prime_trial')}
            className="font-bold text-retro-accent underline underline-offset-4 hover:text-white"
          >
            Try Amazon Prime free for 30 days
          </a>{' '}
          to stream included titles and ad-free add-on channels.
        </p>
      </section>

      <VoteBar movieId={movie.id} movieTitle={movie.title} />

      {movie.consensus && movie.consensus.mentions > 0 ? (
        <aside aria-label="Community pulse" className="mb-12 border border-retro-accent/20 bg-retro-accent/5 p-5">
          <div className="mb-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-retro-accent">
            <MessageSquare className="h-4 w-4" /> Weekly community pulse
          </div>
          <p className="text-sm leading-6 text-retro-text">
            Mentioned in {formatConsensusMentions(movie.consensus.mentions, movie.consensus.lastSynced)} recent online sleep and comfort movie {movie.consensus.mentions === 1 ? 'discussion' : 'discussions'}
            {movie.consensus.vibes.length ? `, most often grouped with ${movie.consensus.vibes.join(', ')} picks` : ''}.
            {' '}Updated {movie.consensus.lastSynced}.
          </p>
        </aside>
      ) : null}

      <aside className="mb-12 border border-border bg-black/20 p-5">
        <div className="mb-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-retro-accent">
          <ShieldCheck className="h-4 w-4" /> Editorial note
        </div>
        <p className="text-sm leading-6 text-retro-text">
          Personal familiarity matters more than any single score. Read{' '}
          <Link to="/criteria/" className="text-retro-accent underline underline-offset-4 hover:text-white">
            how the Nap Index works
          </Link>{' '}
          to see how pacing, sound consistency, and visual stillness are weighed.
        </p>
      </aside>

      {featuredGuides.length ? (
        <section aria-labelledby="featured-guides" className="mb-12">
          <h2 id="featured-guides" className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
            <BookOpen className="h-4 w-4" /> Guides featuring {movie.title}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to={`/${guide.slug}/`}
                className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent"
              >
                {guide.title}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="similar-movies" className="mb-14">
        <h2 id="similar-movies" className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
          <Film className="h-4 w-4" /> Similar movies to fall asleep to
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {similarMovies.map((other) => (
            <Link
              key={other.id}
              to={moviePath(other)}
              className="block border border-border bg-black/20 p-4 transition-colors hover:border-retro-accent/50"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-black uppercase tracking-tight text-white">{other.title}</span>
                <span className="text-xs font-black tabular-nums text-retro-accent">{other.napIndex}/10</span>
              </div>
              <p className="mt-1 text-xs text-retro-text/80">
                {other.year}{other.duration ? ` · ${other.duration}m` : ''} · {movieDistinctiveTags(other).join(', ')}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <QuietNightEssentials className="mb-14" />

      <section aria-labelledby="questions" className="mb-14">
        <h2 id="questions" className="mb-6 text-2xl font-black uppercase tracking-tight text-white">Common questions</h2>
        <div className="divide-y divide-border border-y border-border">
          {faq.map((item) => (
            <div key={item.question} className="py-6">
              <h3 className="mb-2 text-sm font-black text-white">{item.question}</h3>
              <p className="text-sm leading-6 text-retro-text">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Explore viewing guides" className="grid gap-4 border-t border-border pt-6 md:grid-cols-2">
        <Link to="/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">View the full ranked archive</Link>
        <Link to="/movies-to-fall-asleep-to/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Movies to fall asleep to</Link>
        <Link to="/quiet-movies-for-bedtime/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Quiet bedtime movies</Link>
        <Link to="/comfort-movies-for-sleep/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Comfort movies for sleep</Link>
        <Link to="/cozy-movies/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Cozy movies</Link>
        <Link to="/relaxing-movies/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Relaxing movies</Link>
      </section>

      <p className="mt-10 text-sm leading-6 text-retro-text">NapMovies provides subjective entertainment recommendations for quiet-night viewing. It is not medical or sleep advice.</p>
    </main>
  );
}
