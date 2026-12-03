import { readFile } from 'node:fs/promises';
import { z } from 'zod';

const movieSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  year: z.number().int(),
  duration: z.number().int().positive().optional(),
  status: z.union([z.literal('active'), z.literal('archived')]),
  napIndex: z.number().int().min(1).max(10),
  tags: z.array(z.string().min(1)).min(1),
  streaming: z.array(z.string().min(1)).optional(),
  community: z
    .object({
      communityScore: z.number(),
      comfortPicks: z.number().int().nonnegative(),
      voteCount: z.number().int().nonnegative(),
    })
    .optional(),
  consensus: z
    .object({
      mentions: z.number().int().nonnegative(),
      vibes: z.array(z.string().min(1)),
      lastSynced: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    })
    .optional(),
});

const movieListSchema = z.array(movieSchema);

function movieSlug(movie) {
  const base = movie.title
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `movie-${movie.year}`;
}

const MIN_MOVIES = 50;
const MAX_MOVIES = 100;

const raw = await readFile(new URL('../public/movies.json', import.meta.url), 'utf8');
const parsed = JSON.parse(raw);
const movies = movieListSchema.parse(parsed);

if (movies.length < MIN_MOVIES || movies.length > MAX_MOVIES) {
  throw new Error(`Movie catalog must contain between ${MIN_MOVIES} and ${MAX_MOVIES} movies (found ${movies.length}).`);
}

const ids = new Set();
const slugs = new Set();
for (const movie of movies) {
  if (ids.has(movie.id)) {
    throw new Error(`Duplicate movie id: ${movie.id}`);
  }
  ids.add(movie.id);
  const slug = movieSlug(movie);
  if (slugs.has(slug)) {
    throw new Error(`Duplicate movie slug: ${slug} (${movie.title})`);
  }
  slugs.add(slug);
}

console.log(`Validated ${movies.length} movies.`);
