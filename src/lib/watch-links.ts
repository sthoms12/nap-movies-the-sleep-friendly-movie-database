import type { Movie } from '@shared/types';

function readAssociateTag(): string {
  const raw = import.meta.env.VITE_AMAZON_ASSOCIATE_TAG;
  return typeof raw === 'string' ? raw.trim() : '';
}

function cleanSearchTitle(title: string): string {
  return title.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

export function hasAffiliateTag(): boolean {
  return readAssociateTag().length > 0;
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
