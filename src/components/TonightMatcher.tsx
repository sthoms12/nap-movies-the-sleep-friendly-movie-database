import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, ExternalLink, EyeOff, Link2, Moon, Play, RotateCcw, Shuffle, Sparkles, Tv } from 'lucide-react';
import type { Movie } from '@shared/types';
import { recordNightlyPick } from '@/lib/last-pick';
import { moviePath } from '@/lib/movie-slug';
import { getAmazonWatchUrl, getJustWatchUrl } from '@/lib/watch-links';
import { cn } from '@/lib/utils';

interface TonightMatcherProps {
  movies: Movie[];
  initialPickId: string | null;
  availableServices: string[];
  onPickChange?: (movieId: string | null) => void;
}

interface VibeOption {
  id: string;
  label: string;
  tags: string[];
}

interface RuntimeOption {
  id: 'any' | 'short' | 'standard' | 'marathon';
  label: string;
  matches: (duration?: number) => boolean;
}

const SEEN_STORAGE_KEY = 'napmovies_seen_picks_v1';

const VIBE_OPTIONS: VibeOption[] = [
  { id: 'any', label: 'Any vibe', tags: [] },
  { id: 'dark', label: 'Dim & Dark', tags: ['Dark', 'Muted Colors', 'Fog', 'Stillness', 'Night', 'Rain'] },
  { id: 'comfort', label: 'Familiar Comfort', tags: ['Comforting', 'Magic', 'Classic', 'Whimsical', 'Epic', 'Fantasy', 'Storytelling'] },
  { id: 'quiet', label: 'Quiet & Slow', tags: ['Quiet', 'Slow', 'Slow Burn', 'Stillness', 'No Dialogue', 'Minimalist'] },
  { id: 'space', label: 'Space & Ambient', tags: ['Space', 'Ambient', 'Synth', 'Cosmic', 'Neon', 'Dreamlike'] },
  { id: 'dialogue', label: 'Rain & Dialogue', tags: ['Rain', 'Dialogue', 'Fast Dialogue', 'Walking', 'Routine', 'Procedural'] },
];

const RUNTIME_OPTIONS: RuntimeOption[] = [
  { id: 'any', label: 'Any length', matches: () => true },
  { id: 'short', label: 'Under 2h', matches: (d) => typeof d === 'number' && d < 120 },
  { id: 'standard', label: '2h – 2.5h', matches: (d) => typeof d === 'number' && d >= 120 && d < 150 },
  { id: 'marathon', label: '2.5h+ Marathon', matches: (d) => typeof d === 'number' && d >= 150 },
];

function readSeenIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

function writeSeenIds(ids: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota / private mode failures.
  }
}

export function TonightMatcher({
  movies,
  initialPickId,
  availableServices,
  onPickChange,
}: TonightMatcherProps) {
  const [vibeId, setVibeId] = useState<string>('any');
  const [runtimeId, setRuntimeId] = useState<RuntimeOption['id']>('any');
  const [service, setService] = useState<string | null>(null);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [hideSeen, setHideSeen] = useState<boolean>(false);
  const [pickIndex, setPickIndex] = useState<number>(0);
  const [pinnedId, setPinnedId] = useState<string | null>(initialPickId);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    setSeenIds(readSeenIds());
  }, []);

  useEffect(() => {
    if (initialPickId) {
      setPinnedId(initialPickId);
    }
  }, [initialPickId]);

  const seenSet = useMemo(() => new Set(seenIds), [seenIds]);

  const candidates = useMemo(() => {
    const selectedVibe = VIBE_OPTIONS.find((option) => option.id === vibeId) ?? VIBE_OPTIONS[0];
    const selectedRuntime = RUNTIME_OPTIONS.find((option) => option.id === runtimeId) ?? RUNTIME_OPTIONS[0];

    const filtered = movies.filter((movie) => {
      const matchesVibe =
        selectedVibe.tags.length === 0 ||
        movie.tags.some((tag) => selectedVibe.tags.includes(tag));
      const matchesRuntime = selectedRuntime.matches(movie.duration);
      const matchesService =
        !service ||
        Boolean(movie.streaming?.some((s) => s.toLowerCase() === service.toLowerCase()));
      return matchesVibe && matchesRuntime && matchesService;
    });

    if (hideSeen) {
      const unseen = filtered.filter((movie) => !seenSet.has(movie.id));
      if (unseen.length > 0) return unseen;
    }

    return filtered;
  }, [hideSeen, movies, runtimeId, seenSet, service, vibeId]);

  const currentPick = useMemo(() => {
    if (pinnedId) {
      const exact = movies.find((movie) => movie.id === pinnedId);
      if (exact) return exact;
    }
    if (candidates.length === 0) return null;
    return candidates[pickIndex % candidates.length] ?? null;
  }, [candidates, movies, pickIndex, pinnedId]);

  const backupPicks = useMemo(() => {
    if (!currentPick || candidates.length <= 1) return [];
    const startIdx = candidates.findIndex((movie) => movie.id === currentPick.id);
    const ordered = startIdx >= 0
      ? [...candidates.slice(startIdx + 1), ...candidates.slice(0, startIdx)]
      : candidates.filter((movie) => movie.id !== currentPick.id);
    return ordered.slice(0, 2);
  }, [candidates, currentPick]);

  const selectVibe = useCallback((nextVibeId: string) => {
    setVibeId(nextVibeId);
    setPinnedId(null);
    setPickIndex(0);
    onPickChange?.(null);
  }, [onPickChange]);

  const selectRuntime = useCallback((nextRuntimeId: RuntimeOption['id']) => {
    setRuntimeId(nextRuntimeId);
    setPinnedId(null);
    setPickIndex(0);
    onPickChange?.(null);
  }, [onPickChange]);

  const selectService = useCallback((nextService: string | null) => {
    setService(nextService);
    setPinnedId(null);
    setPickIndex(0);
    onPickChange?.(null);
  }, [onPickChange]);

  const handleShuffle = useCallback(() => {
    if (candidates.length <= 1) return;
    setPinnedId(null);
    const currentIdx = currentPick ? candidates.findIndex((m) => m.id === currentPick.id) : -1;
    let nextIdx = (currentIdx + 1) % candidates.length;
    if (candidates.length > 2) {
      const randomOffset = 1 + Math.floor(Math.random() * (candidates.length - 1));
      nextIdx = (Math.max(0, currentIdx) + randomOffset) % candidates.length;
    }
    setPickIndex(nextIdx);
    const nextMovie = candidates[nextIdx];
    onPickChange?.(nextMovie ? nextMovie.id : null);
  }, [candidates, currentPick, onPickChange]);

  const handleChooseBackup = useCallback((movie: Movie) => {
    setPinnedId(movie.id);
    onPickChange?.(movie.id);
  }, [onPickChange]);

  const handleMarkSeen = useCallback(() => {
    if (!currentPick) return;
    setSeenIds((prev) => {
      const next = prev.includes(currentPick.id) ? prev : [...prev, currentPick.id];
      writeSeenIds(next);
      return next;
    });
    if (candidates.length > 1) {
      handleShuffle();
    }
  }, [candidates.length, currentPick, handleShuffle]);

  const handleResetSeen = useCallback(() => {
    setSeenIds([]);
    setHideSeen(false);
    writeSeenIds([]);
  }, []);

  const handleCopyShareLink = useCallback(() => {
    if (!currentPick || typeof window === 'undefined') return;
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set('pick', currentPick.id);
    shareUrl.hash = 'tonight-matcher';
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(shareUrl.toString()).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      });
    }
  }, [currentPick]);

  return (
    <section
      id="tonight-matcher"
      aria-labelledby="tonight-matcher-heading"
      className="mb-12 border border-retro-accent/30 bg-retro-card p-6 md:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-retro-accent">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Picker
          </div>
          <h2 id="tonight-matcher-heading" className="text-2xl font-black uppercase tracking-tight text-white">
            Pick Tonight’s Nap Movie
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-retro-text">
            Tap a vibe and length to get an instant quiet-night pick from the owner-approved catalog.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={hideSeen}
            onClick={() => setHideSeen((prev) => !prev)}
            className={cn(
              'inline-flex min-h-[36px] items-center gap-1.5 border px-3 py-1 text-xs font-black uppercase tracking-wider transition-colors',
              hideSeen
                ? 'border-retro-accent bg-retro-accent/15 text-retro-accent'
                : 'border-white/20 text-retro-text hover:border-retro-accent/50',
            )}
          >
            <EyeOff className="h-3.5 w-3.5" />
            Hide tried ({seenIds.length})
          </button>
          {seenIds.length > 0 && (
            <button
              type="button"
              onClick={handleResetSeen}
              className="inline-flex min-h-[36px] items-center gap-1 border border-white/15 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-retro-text/80 hover:border-retro-accent/40 hover:text-retro-accent"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-retro-text/80">1. Choose tonight’s vibe</p>
          <div className="flex flex-wrap gap-2">
            {VIBE_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={vibeId === option.id}
                onClick={() => selectVibe(option.id)}
                className={cn(
                  'inline-flex min-h-[38px] items-center border px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-colors',
                  vibeId === option.id
                    ? 'border-retro-accent bg-retro-accent/20 text-retro-accent'
                    : 'border-white/20 bg-black/20 text-retro-text hover:border-retro-accent/60 hover:text-white',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-retro-text/80">2. Runtime</p>
          <div className="flex flex-wrap gap-2">
            {RUNTIME_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={runtimeId === option.id}
                onClick={() => selectRuntime(option.id)}
                className={cn(
                  'inline-flex min-h-[38px] items-center border px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-colors',
                  runtimeId === option.id
                    ? 'border-retro-accent bg-retro-accent/20 text-retro-accent'
                    : 'border-white/20 bg-black/20 text-retro-text hover:border-retro-accent/60 hover:text-white',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {availableServices.length > 0 && (
          <div className="space-y-2">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-retro-text/80">3. Streaming service</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={service === null}
                onClick={() => selectService(null)}
                className={cn(
                  'inline-flex min-h-[38px] items-center border px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-colors',
                  service === null
                    ? 'border-retro-accent bg-retro-accent/20 text-retro-accent'
                    : 'border-white/20 bg-black/20 text-retro-text hover:border-retro-accent/60 hover:text-white',
                )}
              >
                Any service
              </button>
              {availableServices.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={service === item}
                  onClick={() => selectService(service === item ? null : item)}
                  className={cn(
                    'inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-colors',
                    service === item
                      ? 'border-retro-accent bg-retro-accent/20 text-retro-accent'
                      : 'border-white/20 bg-black/20 text-retro-text hover:border-retro-accent/60 hover:text-white',
                  )}
                >
                  <Tv className="h-3 w-3" /> {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 border border-retro-muted/30 bg-black/30 p-5 md:p-6">
        {currentPick ? (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-retro-accent">
                  <Moon className="h-3.5 w-3.5" />
                  Tonight’s Match ({candidates.length} {candidates.length === 1 ? 'option' : 'options'})
                </div>
                <h3 className="text-2xl font-black uppercase leading-tight tracking-tight text-white md:text-3xl">
                  <Link
                    to={moviePath(currentPick)}
                    className="hover:text-retro-accent hover:underline hover:underline-offset-4"
                  >
                    {currentPick.title}
                  </Link>
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold uppercase tracking-[0.14em] text-retro-text/80">
                  <span>{currentPick.year}</span>
                  {currentPick.duration ? (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {currentPick.duration} min
                    </span>
                  ) : null}
                  <span className="text-retro-accent">Nap Index {currentPick.napIndex}/10</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleShuffle}
                  disabled={candidates.length <= 1}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-retro-accent bg-retro-accent/15 px-3.5 py-2 text-xs font-black uppercase tracking-wider text-retro-accent hover:bg-retro-accent/25 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Shuffle className="h-3.5 w-3.5" /> Shuffle
                </button>
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/20 bg-black/20 px-3 py-2 text-xs font-black uppercase tracking-wider text-retro-text hover:border-retro-accent/60 hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-retro-accent" /> : <Link2 className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Share'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {currentPick.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-retro-muted/40 bg-black/20 px-2.5 py-1 text-xs font-black uppercase tracking-wider text-retro-text/90"
                >
                  {tag}
                </span>
              ))}
            </div>

            {currentPick.streaming?.length ? (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-retro-text/70">
                  <Tv className="h-3.5 w-3.5" /> Streaming:
                </span>
                {currentPick.streaming.map((provider) => (
                  <span
                    key={provider}
                    className="border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-primary"
                  >
                    {provider}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getAmazonWatchUrl(currentPick)}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={() => recordNightlyPick(currentPick.id)}
                className="inline-flex min-h-[42px] items-center gap-2 border border-retro-accent bg-retro-accent/20 px-4 py-2 text-xs font-black uppercase tracking-widest text-white hover:bg-retro-accent/30"
              >
                <Play className="h-3.5 w-3.5" /> Watch / Rent on Prime
              </a>
              <a
                href={getJustWatchUrl(currentPick)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => recordNightlyPick(currentPick.id)}
                className="inline-flex min-h-[42px] items-center gap-2 border border-white/25 bg-black/30 px-4 py-2 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/60 hover:text-retro-accent"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Where to Watch
              </a>
              <button
                type="button"
                onClick={handleMarkSeen}
                className="inline-flex min-h-[42px] items-center gap-1.5 border border-white/15 px-3 py-2 text-xs font-bold uppercase tracking-wider text-retro-text/80 hover:border-retro-accent/50 hover:text-retro-accent"
              >
                <Check className="h-3.5 w-3.5" /> Already watched
              </button>
            </div>

            {backupPicks.length > 0 && (
              <div className="border-t border-border pt-4">
                <p className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-retro-text/70">
                  Also fits tonight
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {backupPicks.map((backup) => (
                    <button
                      key={backup.id}
                      type="button"
                      onClick={() => handleChooseBackup(backup)}
                      className="flex items-center justify-between gap-2 border border-white/15 bg-black/20 px-3 py-2.5 text-left transition-colors hover:border-retro-accent/50"
                    >
                      <span className="truncate text-xs font-black uppercase tracking-wider text-white">
                        {backup.title}
                      </span>
                      <span className="shrink-0 text-[11px] font-bold text-retro-accent">
                        {backup.napIndex}/10
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-bold text-white">No movies match that exact combination.</p>
            <button
              type="button"
              onClick={() => {
                selectVibe('any');
                selectRuntime('any');
                selectService(null);
              }}
              className="inline-flex min-h-[38px] items-center gap-2 border border-retro-accent bg-retro-accent/15 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-retro-accent hover:bg-retro-accent/25"
            >
              Reset matcher
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
