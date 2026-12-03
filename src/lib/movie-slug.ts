import type { Movie } from '@shared/types';

export function movieSlug(movie: Pick<Movie, 'title' | 'year'>): string {
  const base = movie.title
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `movie-${movie.year}`;
}

export function moviePath(movie: Pick<Movie, 'title' | 'year'>): string {
  return `/movies/${movieSlug(movie)}/`;
}

export function movieDistinctiveTags(movie: Pick<Movie, 'tags'>): string[] {
  const generic = new Set(['Familiar', 'Comfort Rewatch', 'Low Stress']);
  const filtered = movie.tags.filter((tag) => !generic.has(tag));
  return filtered.length ? filtered : movie.tags;
}
