import { readFile, writeFile } from 'node:fs/promises';

const USER_AGENT = 'NapMoviesConsensusSync/1.0 (+https://napmovies.app)';
const QUERIES = [
  { subreddit: 'MovieSuggestions', q: 'movies to fall asleep to', vibe: 'sleep' },
  { subreddit: 'MovieSuggestions', q: 'comfort movies', vibe: 'comfort' },
  { subreddit: 'MovieSuggestions', q: 'cozy movies', vibe: 'cozy' },
  { subreddit: 'MovieSuggestions', q: 'low stimulation movies', vibe: 'low-stimulation' },
  { subreddit: 'movies', q: 'movies to fall asleep to', vibe: 'sleep' },
  { subreddit: 'insomnia', q: 'movies to fall asleep to', vibe: 'sleep' },
];

const VIBE_PATTERNS = [
  { vibe: 'comfort', regex: /\bcomfort\b/i },
  { vibe: 'cozy', regex: /\bcozy|cosy\b/i },
  { vibe: 'low-stimulation', regex: /\blow[\s-]?stim/i },
  { vibe: 'quiet', regex: /\bquiet|ambient|stillness\b/i },
  { vibe: 'relaxing', regex: /\brelaxing|calming|calm\b/i },
  { vibe: 'rainy night', regex: /\brainy|rain\b/i },
];

// Titles that are also common English words need extra context to avoid false positives.
const AMBIGUOUS_TITLES = new Set(['her', 'moon', 'drive', 'arrival', 'prisoners', 'zodiac', 'oblivion', 'columbus', 'paterson']);

function cleanTitle(title) {
  return title.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildMatcher(movie) {
  const cleaned = cleanTitle(movie.title);
  const lower = cleaned.toLowerCase();
  const escaped = escapeRegex(cleaned);
  if (AMBIGUOUS_TITLES.has(lower)) {
    return new RegExp(`(?:\\b${escaped}\\s*\\(${movie.year}\\)|"${escaped}"|'${escaped}'|\\b${escaped}\\s+movie\\b)`, 'i');
  }
  return new RegExp(`\\b${escaped}\\b`, 'i');
}

async function fetchThreads({ subreddit, q, vibe }) {
  const url = `https://www.reddit.com/r/${subreddit}/search.json?q=${encodeURIComponent(q)}&restrict_sr=1&sort=relevance&t=year&limit=25`;
  const response = await fetch(url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from r/${subreddit}`);
  }
  const payload = await response.json();
  const children = payload?.data?.children;
  if (!Array.isArray(children)) return [];
  return children
    .map((entry) => entry?.data)
    .filter(Boolean)
    .map((post) => ({
      id: String(post.id ?? ''),
      text: `${post.title ?? ''}\n${post.selftext ?? ''}`,
      defaultVibe: vibe,
    }));
}

const moviesUrl = new URL('../public/movies.json', import.meta.url);
const raw = await readFile(moviesUrl, 'utf8');
const movies = JSON.parse(raw);

const seenPostIds = new Set();
const threads = [];

for (const query of QUERIES) {
  try {
    const found = await fetchThreads(query);
    for (const thread of found) {
      if (!thread.id || seenPostIds.has(thread.id)) continue;
      seenPostIds.add(thread.id);
      threads.push(thread);
    }
  } catch (error) {
    console.warn(`Consensus query skipped (${query.subreddit} "${query.q}"): ${error instanceof Error ? error.message : String(error)}`);
  }
  await new Promise((resolve) => setTimeout(resolve, 400));
}

if (threads.length === 0) {
  console.log('No public discussion threads fetched; keeping existing consensus data unchanged.');
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);
let updatedCount = 0;

for (const movie of movies) {
  const matcher = buildMatcher(movie);
  let mentions = 0;
  const vibeCounts = new Map();

  for (const thread of threads) {
    if (!matcher.test(thread.text)) continue;
    mentions += 1;
    const matchedVibes = new Set();
    for (const { vibe, regex } of VIBE_PATTERNS) {
      if (regex.test(thread.text)) matchedVibes.add(vibe);
    }
    if (matchedVibes.size === 0 && thread.defaultVibe !== 'sleep') {
      matchedVibes.add(thread.defaultVibe);
    }
    for (const vibe of matchedVibes) {
      vibeCounts.set(vibe, (vibeCounts.get(vibe) ?? 0) + 1);
    }
  }

  if (mentions === 0) continue;

  const vibes = [...vibeCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([vibe]) => vibe);

  const prev = movie.consensus;
  const changed =
    !prev ||
    prev.mentions !== mentions ||
    prev.vibes.join(',') !== vibes.join(',');

  if (changed) {
    movie.consensus = {
      mentions,
      vibes,
      lastSynced: today,
    };
    updatedCount += 1;
  }
}

if (updatedCount === 0) {
  console.log(`Scanned ${threads.length} public threads; consensus signals already up to date.`);
  process.exit(0);
}

const serialized = `[\n${movies.map((movie) => `  ${JSON.stringify(movie)}`).join(',\n')}\n]\n`;
await writeFile(moviesUrl, serialized, 'utf8');
console.log(`Updated weekly consensus signals for ${updatedCount} movies from ${threads.length} public threads.`);
