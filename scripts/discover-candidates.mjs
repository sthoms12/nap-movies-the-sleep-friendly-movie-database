import { readFile, writeFile } from 'node:fs/promises';

const BRAVE_SEARCH_API_KEY = process.env.BRAVE_SEARCH_API_KEY?.trim();

if (!BRAVE_SEARCH_API_KEY) {
  console.log('BRAVE_SEARCH_API_KEY is not set; skipping monthly candidate discovery.');
  process.exit(0);
}

const MAX_CATALOG = 100;
const REQUEST_DELAY_MS = 1150;

const QUERIES = [
  { label: 'Sleep / nap movies', q: '"movies to fall asleep to" (site:reddit.com OR site:letterboxd.com)' },
  { label: 'Comfort movies', q: '"best comfort movies" (site:reddit.com OR site:letterboxd.com)' },
  { label: 'Cozy movies', q: '"cozy movies" night (site:reddit.com OR site:letterboxd.com)' },
  { label: 'Low-stimulation (adults)', q: '"low stimulation movies" adults (site:reddit.com OR site:letterboxd.com)' },
];

// Curated pool of well-known sleep/comfort/cozy/low-stimulation films outside the initial 50
// so snippet matching stays high-precision with zero LLM cost.
const CANDIDATE_POOL = [
  { title: 'Pride & Prejudice', year: 2005, suggestedTags: ['Period Drama', 'Rain', 'Cozy'] },
  { title: 'My Neighbor Totoro', year: 1988, suggestedTags: ['Animation', 'Nature', 'Cozy'] },
  { title: "Kiki's Delivery Service", year: 1989, suggestedTags: ['Animation', 'Gentle', 'Cozy'] },
  { title: 'Spirited Away', year: 2001, suggestedTags: ['Animation', 'Atmospheric', 'Dreamlike'] },
  { title: 'Howl’s Moving Castle', year: 2004, suggestedTags: ['Animation', 'Magic', 'Cozy'] },
  { title: 'The Princess Bride', year: 1987, suggestedTags: ['Classic', 'Storytelling', 'Comforting'] },
  { title: 'Studio Ghibli', year: 1988, suggestedTags: ['Animation', 'Cozy', 'Gentle'] },
  { title: 'Chef', year: 2014, suggestedTags: ['Food', 'Low Stakes', 'Comforting'] },
  { title: 'The Secret Life of Walter Mitty', year: 2013, suggestedTags: ['Scenic', 'Uplifting', 'Calm'] },
  { title: 'Ratatouille', year: 2007, suggestedTags: ['Animation', 'Cozy', 'Warm'] },
  { title: 'Fantastic Mr. Fox', year: 2009, suggestedTags: ['Autumn', 'Whimsical', 'Cozy'] },
  { title: 'Little Women', year: 2019, suggestedTags: ['Period Drama', 'Warm', 'Cozy'] },
  { title: 'Paddington', year: 2014, suggestedTags: ['Gentle', 'Warm', 'Cozy'] },
  { title: 'Paddington 2', year: 2017, suggestedTags: ['Gentle', 'Warm', 'Comforting'] },
  { title: 'The Holiday', year: 2006, suggestedTags: ['Winter', 'Cozy', 'Comforting'] },
  { title: 'When Harry Met Sally', year: 1989, suggestedTags: ['Autumn', 'Dialogue', 'Classic'] },
  { title: "You've Got Mail", year: 1998, suggestedTags: ['Autumn', 'Cozy', 'Dialogue'] },
  { title: 'Notting Hill', year: 1999, suggestedTags: ['Gentle', 'Cozy', 'Classic'] },
  { title: 'The Martian', year: 2015, suggestedTags: ['Space', 'Procedural', 'Steady'] },
  { title: '2001: A Space Odyssey', year: 1968, suggestedTags: ['Space', 'Slow', 'Ambient'] },
  { title: 'Master and Commander', year: 2003, suggestedTags: ['Sea', 'Historical', 'Atmospheric'] },
  { title: 'Oceans Eleven', year: 2001, suggestedTags: ['Smooth', 'Rewatch', 'Easygoing'] },
  { title: 'Groundhog Day', year: 1993, suggestedTags: ['Winter', 'Routine', 'Classic'] },
  { title: 'The Truman Show', year: 1998, suggestedTags: ['Familiar', 'Classic', 'Gentle'] },
  { title: 'Midnight in Paris', year: 2011, suggestedTags: ['Rain', 'Dreamlike', 'Cozy'] },
  { title: 'Amelie', year: 2001, suggestedTags: ['Whimsical', 'Soft Colors', 'Cozy'] },
  { title: 'Good Will Hunting', year: 1997, suggestedTags: ['Dialogue', 'Classic', 'Comforting'] },
  { title: 'Dead Poets Society', year: 1989, suggestedTags: ['Autumn', 'Classic', 'Warm'] },
  { title: 'The Intern', year: 2015, suggestedTags: ['Low Stakes', 'Routine', 'Comforting'] },
  { title: 'Julie & Julia', year: 2009, suggestedTags: ['Food', 'Cozy', 'Warm'] },
  { title: 'Dune', year: 2021, suggestedTags: ['Desert', 'Slow', 'Atmospheric'] },
  { title: 'The Chronicles of Narnia', year: 2005, suggestedTags: ['Fantasy', 'Winter', 'Cozy'] },
  { title: 'Shrek', year: 2001, suggestedTags: ['Animation', 'Familiar', 'Comforting'] },
  { title: 'Toy Story', year: 1995, suggestedTags: ['Animation', 'Classic', 'Comforting'] },
  { title: 'Monsters, Inc.', year: 2001, suggestedTags: ['Animation', 'Familiar', 'Cozy'] },
  { title: 'School of Rock', year: 2003, suggestedTags: ['Classic', 'Warm', 'Comforting'] },
  { title: 'Ferris Bueller', year: 1986, suggestedTags: ['Classic', 'Easygoing', 'Familiar'] },
  { title: 'The Big Lebowski', year: 1998, suggestedTags: ['Hangout', 'Dialogue', 'Rewatch'] },
  { title: 'Dazed and Confused', year: 1993, suggestedTags: ['Hangout', 'Nostalgic', 'Easygoing'] },
  { title: 'Almost Famous', year: 2000, suggestedTags: ['Nostalgic', 'Warm', 'Music'] },
  { title: 'Perfect Days', year: 2023, suggestedTags: ['Routine', 'Quiet', 'Stillness'] },
  { title: 'After Yang', year: 2021, suggestedTags: ['Quiet', 'Soft Colors', 'Slow'] },
  { title: 'Past Lives', year: 2023, suggestedTags: ['Quiet', 'Dialogue', 'Gentle'] },
  { title: 'The Holdovers', year: 2023, suggestedTags: ['Winter', 'Cozy', 'Dialogue'] },
  { title: 'Call Me by Your Name', year: 2017, suggestedTags: ['Summer', 'Slow', 'Atmospheric'] },
  { title: 'Nomadland', year: 2020, suggestedTags: ['Nature', 'Quiet', 'Slow'] },
  { title: 'Minari', year: 2020, suggestedTags: ['Countryside', 'Gentle', 'Quiet'] },
  { title: 'Drive My Car', year: 2021, suggestedTags: ['Slow', 'Quiet', 'Dialogue'] },
];

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function searchBrave(q) {
  const url = `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(q)}&count=15&country=US&search_lang=en&freshness=pm`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'X-Subscription-Token': BRAVE_SEARCH_API_KEY,
    },
  });
  if (!response.ok) throw new Error(`Brave Search HTTP ${response.status}`);
  const payload = await response.json();
  return Array.isArray(payload?.web?.results) ? payload.web.results : [];
}

const moviesUrl = new URL('../public/movies.json', import.meta.url);
const movies = JSON.parse(await readFile(moviesUrl, 'utf8'));
const existingNormalized = new Set(movies.map((m) => normalize(m.title.replace(/\([^)]*\)/g, ''))));

const results = [];
for (const { label, q } of QUERIES) {
  try {
    const items = await searchBrave(q);
    for (const item of items) {
      results.push({
        label,
        title: item.title ?? '',
        description: item.description ?? '',
        url: item.url ?? '',
      });
    }
  } catch (error) {
    console.warn(`Query skipped (${label}): ${error instanceof Error ? error.message : String(error)}`);
  }
  await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY_MS));
}

const scores = new Map();
for (const candidate of CANDIDATE_POOL) {
  if (existingNormalized.has(normalize(candidate.title))) continue;
  const regex = new RegExp(`\\b${escapeRegex(candidate.title.replace(/’/g, "'"))}\\b`, 'i');
  let hits = 0;
  const labels = new Set();
  const sources = [];
  for (const item of results) {
    const text = `${item.title}\n${item.description}`.replace(/’/g, "'");
    if (regex.test(text)) {
      hits += 1;
      labels.add(item.label);
      if (item.url && sources.length < 2) sources.push(item.url);
    }
  }
  if (hits > 0) {
    scores.set(candidate.title, { candidate, hits, labels: [...labels], sources });
  }
}

const top = [...scores.values()]
  .sort((a, b) => b.hits - a.hits || a.candidate.title.localeCompare(b.candidate.title))
  .slice(0, 5);

const remainingSlots = Math.max(0, MAX_CATALOG - movies.length);
const month = new Date().toISOString().slice(0, 7);

const lines = [
  `## Monthly NapMovies Candidate Digest (${month})`,
  '',
  `- **Current catalog size:** ${movies.length} / ${MAX_CATALOG} (guardrail: 50–100 movies max)`,
  remainingSlots > 0
    ? `- **Open slots available:** ${remainingSlots}`
    : '- **Catalog at 100-movie cap:** Use **1-in, 1-out** swaps if adding any candidate below.',
  `- **Threads scanned:** ${results.length} recent sleep/comfort/cozy/low-stimulation results via Brave Search`,
  '',
];

if (top.length === 0) {
  lines.push('No new high-signal candidates surfaced this month beyond titles already in `public/movies.json`.');
} else {
  lines.push('### Top candidate additions', '');
  top.forEach((entry, idx) => {
    const { candidate, hits, labels, sources } = entry;
    lines.push(
      `${idx + 1}. **${candidate.title} (${candidate.year})** — ${hits} recent ${hits === 1 ? 'mention' : 'mentions'} (${labels.join(', ')}) · Suggested tags: \`${candidate.suggestedTags.join('`, `')}\``,
    );
    if (sources.length) {
      lines.push(`   - Sources: ${sources.join(' · ')}`);
    }
  });
}

if (remainingSlots === 0) {
  const lowestConsensus = [...movies]
    .sort((a, b) => (a.consensus?.mentions ?? 0) - (b.consensus?.mentions ?? 0) || a.napIndex - b.napIndex)
    .slice(0, 5);
  lines.push('', '### Lowest-consensus current titles (swap candidates if at 100)', '');
  for (const movie of lowestConsensus) {
    lines.push(`- **${movie.title} (${movie.year})** — Nap Index ${movie.napIndex}/10 · Consensus mentions: ${movie.consensus?.mentions ?? 0}`);
  }
}

lines.push('', '_Generated automatically on the 1st of the month. Catalog changes remain 100% owner-approved._', '');

const report = lines.join('\n');
const outPath = process.env.CANDIDATE_REPORT_PATH;
if (outPath) {
  await writeFile(outPath, report, 'utf8');
}
console.log(report);
