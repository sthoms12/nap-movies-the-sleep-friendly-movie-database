import { readFile, writeFile } from 'node:fs/promises';

const TMDB_API_TOKEN = process.env.TMDB_API_TOKEN?.trim();

if (!TMDB_API_TOKEN) {
  console.log('TMDB_API_TOKEN is not set; skipping streaming provider sync.');
  process.exit(0);
}

const PROVIDER_MAP = new Map([
  ['Netflix', 'Netflix'],
  ['Netflix Standard with Ads', 'Netflix'],
  ['Max', 'Max'],
  ['HBO Max', 'Max'],
  ['Max Amazon Channel', 'Max'],
  ['Amazon Prime Video', 'Prime Video'],
  ['Amazon Prime Video with Ads', 'Prime Video'],
  ['Prime Video', 'Prime Video'],
  ['Hulu', 'Hulu'],
  ['Disney Plus', 'Disney+'],
  ['Apple TV Plus', 'Apple TV+'],
  ['Apple TV+', 'Apple TV+'],
  ['Peacock Premium', 'Peacock'],
  ['Peacock Premium Plus', 'Peacock'],
  ['Paramount Plus', 'Paramount+'],
  ['Paramount+ Amazon Channel', 'Paramount+'],
  ['Tubi TV', 'Tubi'],
  ['Criterion Channel', 'Criterion Channel'],
  ['Pluto TV', 'Pluto TV'],
  ['MUBI', 'MUBI'],
]);

function cleanTitle(title) {
  return title.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

async function tmdbGet(pathname) {
  const response = await fetch(`https://api.themoviedb.org/3${pathname}`, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${TMDB_API_TOKEN}`,
    },
  });
  if (!response.ok) {
    throw new Error(`TMDB HTTP ${response.status} for ${pathname}`);
  }
  return response.json();
}

async function findTmdbMovieId(movie) {
  const query = encodeURIComponent(cleanTitle(movie.title));
  const data = await tmdbGet(`/search/movie?query=${query}&year=${movie.year}&include_adult=false&language=en-US&page=1`);
  if (Array.isArray(data.results) && data.results.length > 0) {
    return data.results[0].id;
  }
  const fallback = await tmdbGet(`/search/movie?query=${query}&include_adult=false&language=en-US&page=1`);
  if (Array.isArray(fallback.results) && fallback.results.length > 0) {
    return fallback.results[0].id;
  }
  return null;
}

async function fetchUsStreamingProviders(tmdbId) {
  const data = await tmdbGet(`/movie/${tmdbId}/watch/providers`);
  const us = data?.results?.US;
  if (!us) return [];
  const rawList = [...(us.flatrate ?? []), ...(us.free ?? []), ...(us.ads ?? [])];
  const normalized = [];
  const seen = new Set();
  for (const item of rawList) {
    const mapped = PROVIDER_MAP.get(item.provider_name);
    if (mapped && !seen.has(mapped)) {
      seen.add(mapped);
      normalized.push(mapped);
    }
  }
  return normalized.slice(0, 4);
}

const moviesUrl = new URL('../public/movies.json', import.meta.url);
const raw = await readFile(moviesUrl, 'utf8');
const movies = JSON.parse(raw);

let updatedCount = 0;

for (const movie of movies) {
  try {
    const tmdbId = await findTmdbMovieId(movie);
    if (!tmdbId) continue;
    const providers = await fetchUsStreamingProviders(tmdbId);
    const prev = Array.isArray(movie.streaming) ? movie.streaming : [];
    if (providers.length > 0) {
      if (providers.join(',') !== prev.join(',')) {
        movie.streaming = providers;
        updatedCount += 1;
      }
    } else if ('streaming' in movie) {
      delete movie.streaming;
      updatedCount += 1;
    }
  } catch (error) {
    console.warn(`Skipping "${movie.title}": ${error instanceof Error ? error.message : String(error)}`);
  }
  await new Promise((resolve) => setTimeout(resolve, 120));
}

if (updatedCount === 0) {
  console.log('Streaming providers already up to date.');
  process.exit(0);
}

const serialized = `[\n${movies.map((movie) => `  ${JSON.stringify(movie)}`).join(',\n')}\n]\n`;
await writeFile(moviesUrl, serialized, 'utf8');
console.log(`Updated streaming providers for ${updatedCount} movies.`);
