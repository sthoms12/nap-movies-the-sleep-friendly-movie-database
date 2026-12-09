import type { Movie } from '@shared/types';

function readAssociateTag(): string {
  const raw = import.meta.env.VITE_AMAZON_ASSOCIATE_TAG;
  return typeof raw === 'string' ? raw.trim() : '';
}

function readAppleAffiliateToken(): string {
  const raw = import.meta.env.VITE_APPLE_AFFILIATE_TOKEN;
  return typeof raw === 'string' ? raw.trim() : '';
}

function cleanSearchTitle(title: string): string {
  return title.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

export function hasAffiliateTag(): boolean {
  return readAssociateTag().length > 0;
}

export function hasAppleAffiliateToken(): boolean {
  return readAppleAffiliateToken().length > 0;
}

export function getAmazonWatchUrl(movie: Movie): string {
  const params = new URLSearchParams({
    k: `${cleanSearchTitle(movie.title)} ${movie.year}`,
    i: 'instant-video',
  });
  const tag = readAssociateTag();
  if (tag) {
    params.set('tag', tag);
  }
  return `https://www.amazon.com/s?${params.toString()}`;
}

export function getAmazonPhysicalUrl(movie: Movie): string {
  const params = new URLSearchParams({
    k: `${cleanSearchTitle(movie.title)} ${movie.year} blu-ray`,
    i: 'movies-tv',
  });
  const tag = readAssociateTag();
  if (tag) {
    params.set('tag', tag);
  }
  return `https://www.amazon.com/s?${params.toString()}`;
}

export function getAmazonPrimeTrialUrl(): string {
  const params = new URLSearchParams();
  const tag = readAssociateTag();
  if (tag) {
    params.set('tag', tag);
  }
  const query = params.toString();
  return query ? `https://www.amazon.com/tryprimefree?${query}` : 'https://www.amazon.com/tryprimefree';
}

export function getAppleTvWatchUrl(movie: Movie): string {
  const token = readAppleAffiliateToken();
  if (movie.appleTvId) {
    const params = new URLSearchParams();
    if (token) {
      params.set('at', token);
    }
    const query = params.toString();
    const base = `https://tv.apple.com/us/movie/${encodeURIComponent(movie.appleTvId)}`;
    return query ? `${base}?${query}` : base;
  }
  const params = new URLSearchParams({
    term: `${cleanSearchTitle(movie.title)} ${movie.year}`,
  });
  if (token) {
    params.set('at', token);
  }
  return `https://tv.apple.com/us/search?${params.toString()}`;
}

export function getJustWatchUrl(movie: Movie): string {
  const params = new URLSearchParams({
    q: cleanSearchTitle(movie.title),
  });
  return `https://www.justwatch.com/us/search?${params.toString()}`;
}

export interface QuietNightEssential {
  id: string;
  label: string;
  title: string;
  description: string;
  url: string;
}

function buildAmazonSearchUrl(query: string): string {
  const params = new URLSearchParams({ k: query });
  const tag = readAssociateTag();
  if (tag) {
    params.set('tag', tag);
  }
  return `https://www.amazon.com/s?${params.toString()}`;
}

export function getQuietNightEssentials(): QuietNightEssential[] {
  return [
    {
      id: 'sleep-mask',
      label: 'Screen Glare',
      title: 'Contoured Blackout Sleep Mask',
      description: 'Soft eye-cup mask for listening to familiar rewatches without screen brightness.',
      url: buildAmazonSearchUrl('contoured 3d blackout sleep mask'),
    },
    {
      id: 'amber-lamp',
      label: 'Room Lighting',
      title: 'Warm Amber Bedside Lamp',
      description: 'Low-lumen warm bulb that keeps the room dim while a movie plays in the background.',
      url: buildAmazonSearchUrl('warm amber bedside lamp dimmable'),
    },
    {
      id: 'sleep-earbuds',
      label: 'Quiet Audio',
      title: 'Side-Sleeper Soft Earbuds',
      description: 'Low-profile silicone earbuds for steady movie audio without waking anyone else.',
      url: buildAmazonSearchUrl('soft silicone earbuds for side sleepers'),
    },
  ];
}
