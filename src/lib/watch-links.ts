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

export function getAmazonAudibleTrialUrl(): string {
  const params = new URLSearchParams();
  const tag = readAssociateTag();
  if (tag) {
    params.set('tag', tag);
  }
  const query = params.toString();
  return query ? `https://www.amazon.com/hz/audible/mlp?${query}` : 'https://www.amazon.com/hz/audible/mlp';
}

export interface QuietNightEssential {
  id: string;
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
}

function buildAmazonProductUrl(asin: string): string {
  const params = new URLSearchParams();
  const tag = readAssociateTag();
  if (tag) {
    params.set('tag', tag);
  }
  const query = params.toString();
  return query ? `https://www.amazon.com/dp/${asin}?${query}` : `https://www.amazon.com/dp/${asin}`;
}

export function getQuietNightEssentials(): QuietNightEssential[] {
  return [
    {
      id: 'sleep-mask-mzoo',
      label: 'Screen Glare',
      title: 'MZOO 3D Blackout Sleep Mask',
      description: 'Deep contoured eye cups block bedroom and TV light while you listen to a familiar rewatch.',
      ctaLabel: 'Check on Amazon',
      url: buildAmazonProductUrl('B07KC5DWCC'),
    },
    {
      id: 'sleep-earbuds-a20',
      label: 'Quiet Audio',
      title: 'Soundcore Sleep A20 Earbuds',
      description: 'Low-profile side-sleeper Bluetooth earbuds for steady movie audio without waking a partner.',
      ctaLabel: 'Check on Amazon',
      url: buildAmazonProductUrl('B0CRGR2TS5'),
    },
    {
      id: 'bedside-light-hatch',
      label: 'Room Lighting',
      title: 'Hatch Restore 3 Bedside Light',
      description: 'Dimmable warm amber night light and sound machine for a calm, low-glare wind-down routine.',
      ctaLabel: 'Check on Amazon',
      url: buildAmazonProductUrl('B0DLLTJFJL'),
    },
    {
      id: 'audible-free-trial',
      label: 'Zero Screen',
      title: 'Audible 30-Day Free Trial',
      description: 'Skip screen brightness altogether with calm audiobooks and sleep stories on a sleep timer.',
      ctaLabel: 'Try Audible Free',
      url: getAmazonAudibleTrialUrl(),
    },
  ];
}
