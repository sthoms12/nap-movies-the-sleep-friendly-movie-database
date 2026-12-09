import { readFile, writeFile } from 'node:fs/promises';

const BRAVE_SEARCH_API_KEY = process.env.BRAVE_SEARCH_API_KEY?.trim();

if (!BRAVE_SEARCH_API_KEY) {
  console.log('BRAVE_SEARCH_API_KEY is not set; skipping weekly consensus sync.');
  process.exit(0);
}

// Rotating batch of 10 movies per weekly run, up to 3 pages of 20 results each
// (max 30 Brave queries/week, ~120-130/month, well under the 2,000/month free tier).
const BATCH_SIZE = 10;
const PAGE_SIZE = 20;
const MAX_PAGES = 3;
const REQUEST_DELAY_MS = 1150; // Respect Brave Free tier 1 req/sec limit.

const VIBE_PATTERNS = [
  { vibe: 'comfort', regex: /\bcomfort\b/i },
  { vibe: 'cozy', regex: /\bcozy|cosy\b/i },
  { vibe: 'low-stimulation', regex: /\blow[\s-]?stim/i },
  { vibe: 'quiet', regex: /\bquiet|ambient|stillness|gentle\b/i },
  { vibe: 'relaxing', regex: /\brelaxing|calming|calm|soothing\b/i },
  { vibe: 'rainy night', regex: /\brainy|rain\b/i },
  { vibe: 'background', regex: /\bbackground|rewatch\b/i },
];

function cleanTitle(title) {
  return title.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

async function searchBrave(movie) {
  const title = cleanTitle(movie.title);
  const query = `"${title}" ("fall asleep" OR "comfort movie" OR "cozy movie" OR "low stimulation" OR "relaxing movie") (site:reddit.com OR site:letterboxd.com)`;
  const seenUrls = new Set();
  const collected = [];

  for (let offset = 0; offset < MAX_PAGES; offset += 1) {
    if (offset > 0) {
      await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY_MS));
    }
    const url = `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}&count=${PAGE_SIZE}&offset=${offset}&country=US&search_lang=en`;
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'X-Subscription-Token': BRAVE_SEARCH_API_KEY,
      },
    });
    if (!response.ok) {
      throw new Error(`Brave Search HTTP ${response.status}`);
    }
    const payload = await response.json();
    const results = Array.isArray(payload?.web?.results) ? payload.web.results : [];
    for (const item of results) {
      const key = item?.url ?? `${item?.title ?? ''}|${item?.description ?? ''}`;
      if (!seenUrls.has(key)) {
        seenUrls.add(key);
        collected.push(item);
      }
    }
    if (results.length < PAGE_SIZE || payload?.query?.more_results_available === false) {
      break;
    }
  }

  return collected;
}

const moviesUrl = new URL('../public/movies.json', import.meta.url);
const raw = await readFile(moviesUrl, 'utf8');
const movies = JSON.parse(raw);

// Pick the 10 movies with missing or oldest consensus.lastSynced so the full catalog rotates every 5 weeks.
const batch = [...movies]
  .sort((a, b) => {
    const aDate = a.consensus?.lastSynced ?? '';
    const bDate = b.consensus?.lastSynced ?? '';
    if (aDate !== bDate) return aDate < bDate ? -1 : 1;
    return a.id.localeCompare(b.id);
  })
  .slice(0, BATCH_SIZE);

const today = new Date().toISOString().slice(0, 10);
let updatedCount = 0;

for (const movie of batch) {
  try {
    const results = await searchBrave(movie);
    const mentions = results.length;
    const vibeCounts = new Map();

    for (const item of results) {
      const text = `${item.title ?? ''}\n${item.description ?? ''}`;
      for (const { vibe, regex } of VIBE_PATTERNS) {
        if (regex.test(text)) {
          vibeCounts.set(vibe, (vibeCounts.get(vibe) ?? 0) + 1);
        }
      }
    }

    const vibes = [...vibeCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 3)
      .map(([vibe]) => vibe);

    if (mentions > 0) {
      const prev = movie.consensus;
      const changed =
        !prev ||
        prev.mentions !== mentions ||
        prev.vibes.join(',') !== vibes.join(',') ||
        prev.lastSynced !== today;

      if (changed) {
        movie.consensus = {
          mentions,
          vibes,
          lastSynced: today,
        };
        updatedCount += 1;
      }
    }
  } catch (error) {
    console.warn(`Skipping consensus sync for "${movie.title}": ${error instanceof Error ? error.message : String(error)}`);
  }

  await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY_MS));
}

if (updatedCount === 0) {
  console.log(`Checked ${batch.length} movies via Brave Search; consensus data already up to date.`);
  process.exit(0);
}

const serialized = `[\n${movies.map((movie) => `  ${JSON.stringify(movie)}`).join(',\n')}\n]\n`;
await writeFile(moviesUrl, serialized, 'utf8');
console.log(`Updated weekly consensus signals for ${updatedCount} movies via Brave Search.`);
