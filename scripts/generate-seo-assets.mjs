import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeSecurityHeaders } from './security-headers.mjs';

const siteOrigin = 'https://napmovies.app';
const distDir = path.resolve('dist');
const movies = JSON.parse(fs.readFileSync(path.resolve('public/movies.json'), 'utf8'));
const organizationId = `${siteOrigin}/#organization`;
const websiteId = `${siteOrigin}/#website`;
const logoFile = 'og-napmovies.png';
const logoUrl = fs.existsSync(path.resolve('public', logoFile)) ? `${siteOrigin}/${logoFile}` : undefined;

const movieDurationById = new Map(movies.map((movie) => [movie.id, movie.duration]));

function formatCollectionRuntime(id) {
  const minutes = movieDurationById.get(id);
  if (!minutes) return 'multi-hour';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0
    ? `${minutes.toLocaleString('en-US')}-minute (${hours}h ${mins}m)`
    : `${minutes.toLocaleString('en-US')}-minute (${hours}h)`;
}

const routes = [
  {
    path: '/',
    output: path.join(distDir, 'index.html'),
    title: 'NapMovies | Nap Movies to Fall Asleep To',
    description: 'NapMovies is a free sleepy movie site: 50 movies to fall asleep to, ranked by the Nap Index for familiar stories, steady pacing and quiet sound. No sign-up, no streaming.',
    h1: 'NapMovies',
    itemListName: 'Movies to fall asleep to',
    answer: 'NapMovies is a free sleepy movie site: a ranked archive of 50 nap movies, familiar rewatches with steady pacing and quiet-night comfort. It does not stream movies; each pick links to where you can watch it.',
    movieIds: movies.map((movie) => movie.id),
    faq: [
      ['What makes a good nap movie?', 'A useful nap movie is usually a familiar rewatch with steady pacing, predictable sound, and a mood you already know.'],
      ['How does the Nap Index work?', 'The Nap Index weighs familiarity, pacing, sound, visual stillness, atmosphere, runtime, and rewatch comfort.'],
      ['Can community votes change the official ranking?', 'Community votes will help refine scores, but the public ranking changes only after owner approval.'],
      ['What are nap movies?', 'Nap movies are films people rewatch at night because steady pacing, predictable sound, and familiar stories make them easy movies to nap to. NapMovies ranks these titles with the owner-approved Nap Index, which weighs familiarity, pacing, sound, visual stillness, atmosphere, runtime, and rewatch comfort.'],
      ['How many movies are in the NapMovies archive?', 'The archive currently ranks 50 owner-approved movies. Community votes will help refine scores, but the public ranking changes only after owner approval.'],
      ['Does NapMovies stream movies?', 'No. NapMovies is a ranked guide for quiet-night viewing; it does not host or stream any films.'],
      ['What range does the Nap Index use?', 'Scores are shown on a 0–10 scale. Every movie currently in the archive scores 8 or 9, reflecting that only vetted comfort rewatches make the cut.'],
    ],
  },
  {
    path: '/criteria/',
    output: path.join(distDir, 'criteria', 'index.html'),
    title: 'How the Nap Index Works | NapMovies Methodology',
    description: 'Learn how NapMovies uses familiarity, steady pacing, sound, visual stillness, atmosphere, and rewatch comfort to create owner-approved rankings.',
    h1: 'How the Nap Index works',
    answer: 'The Nap Index is a subjective editorial score for quiet-night viewing, not a medical assessment or a measure of movie quality.',
  },
  {
    path: '/movies-to-fall-asleep-to/',
    output: path.join(distDir, 'movies-to-fall-asleep-to', 'index.html'),
    title: 'Best Movies to Fall Asleep To | Ranked by NapMovies',
    description: 'The best movies to fall asleep to, ranked by the Nap Index: familiar rewatches like Harry Potter, Lord of the Rings and Interstellar with steady pacing and even sound.',
    h1: 'Movies to fall asleep to',
    answer: 'Movies to nap to are usually familiar rewatches with steady pacing, predictable sound, and a mood you already know.',
    introduction: 'This owner-approved shortlist from the NapMovies catalog favors movies you can rejoin after drifting off. Familiar stories, longer runtimes, and consistent atmosphere carry more weight than conventional movie quality.',
    quickAnswer: 'The best movies to fall asleep to are familiar rewatches with steady pacing and even sound, so nothing jolts you awake. The top Nap Index picks are Harry Potter (complete series), The Lord of the Rings extended trilogy, The Hobbit trilogy, Interstellar and Moneyball, each rated 9/10. Long runtimes help: you can drift off and pick up the story again tomorrow.',
    lead: [
      `Harry Potter (Complete Film Series) (2001), Nap Index 9/10. Familiar wizarding world, gentle scoring, and a ${formatCollectionRuntime('01')} total runtime across eight films make it an easy rewatch to drift off to.`,
      `The Lord of the Rings (Extended Editions Trilogy) (2001), Nap Index 9/10. A ${formatCollectionRuntime('02')} total runtime across the extended trilogy, warm Shire openings, and a story you already know by heart.`,
      'Moneyball (2011), Nap Index 9/10. Steady conversational rhythm, low-key office and ballpark routine, and no jarring action spikes.',
      'A River Runs Through It (1992), Nap Index 9/10. Soft narration, flowing water, and unhurried nature pacing from start to finish.',
    ],
    movieIds: ['01', '02', '05', '06', '08', '15', '24', '25', '26', '33', '34', '36', '37'],
    faq: [
      ['What should I watch while I fall asleep?', 'A movie you have already seen, with a calm soundtrack and no sudden loud scenes. Rewatches work because your brain does not need to follow the plot. Start with the Nap Index top picks above.'],
      ['What are some good sleeper movies?', 'Sleeper movies are slow, low-stakes films with soft sound. On NapMovies the highest rated are the Harry Potter series, The Lord of the Rings extended trilogy and A River Runs Through It.'],
      ['What are good movies to watch before bed?', 'Pick something familiar and visually calm, with dialogue at an even volume. See the quiet bedtime and visually dark lists for lower-key choices.'],
      ['Are sleepy movies the same as boring movies?', 'No. A good sleepy movie is one you like but know well, so it is calming rather than dull.'],
      ['What makes a movie good to fall asleep to?', 'NapMovies looks for familiar stories, steady pacing, manageable sound changes, visual calm, and enough runtime to avoid choosing another title quickly.'],
      ['Does the highest Nap Index work for everyone?', 'No. The Nap Index is an editorial guide, and your own familiarity with a movie can matter more than its position.'],
      ['Are these sleep recommendations medical advice?', 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.'],
      ['What is the best Harry Potter movie to fall asleep to?', 'Harry Potter (Complete Film Series) sits at number 2 on this list with a Nap Index of 9/10. The familiar wizarding world, gentle scoring, and a story you already know make it one of the strongest comfort rewatches in the archive.'],
      ['What is a good movie to fall asleep to when your brain is tired?', 'Start with a familiar rewatch that needs zero mental effort: Harry Potter (Complete Film Series), Moneyball, or The Shawshank Redemption (all 9/10 on the Nap Index) keep dialogue and pacing steady so you can drift off mid-scene.'],
      ['What are the best quiet movies to fall asleep to if I want minimal dialogue?', 'For slower scenes, hushed soundscapes, and restrained dialogue, browse our quiet movies for bedtime — including Dances with Wolves, The Tree of Life, Arrival, and Paterson.'],
      ['Should I pick a comfort, cozy, or relaxing movie to fall asleep to?', 'Choose comfort movies for sleep when rewatch familiarity matters most, cozy movies for warm and inviting worlds, or relaxing movies for calm nature and unhurried pacing.'],
      ['Looking for visually dark or lower-brightness movies to fall asleep to?', 'If bright screen glare keeps you awake, browse our visually dark movies to fall asleep to for dim, muted picks, or see familiar comfort movies for sleep if you prefer cozy rewatches.'],
    ],
  },
  {
    path: '/quiet-movies-for-bedtime/',
    output: path.join(distDir, 'quiet-movies-for-bedtime', 'index.html'),
    title: 'Quiet Movies for Bedtime: Calm Films to Sleep To | NapMovies',
    description: 'Quiet movies for bedtime, selected for stillness, restrained dialogue, ambient sound, and slower pacing from the NapMovies archive.',
    h1: 'Quiet movies for bedtime',
    answer: 'Quiet movies for bedtime are films with still shots, soft dialogue and steady ambient sound, so they wind you down instead of waking you up. The top Nap Index quiet picks are Arrival, Moon, Solaris (2002), A Ghost Story and The Tree of Life. Each scores 8/10 or higher on the Nap Index and has long, calm stretches.',
    introduction: 'These official-catalog bedtime movies emphasize stillness, atmosphere, routine, and quieter stretches. Some contain serious themes, so the best choice is a title whose story and sound profile you already know.',
    lead: [
      'Dances with Wolves (1990), Nap Index 9/10. Long 181-minute runtime, quiet frontier soundscapes, and unhurried nature scenes.',
      'The Tree of Life (2011), Nap Index 9/10. Whispered narration, hushed score, and slow cosmic imagery with minimal sudden noise.',
      'Paterson (2016), Nap Index 8/10. Gentle daily routine, soft spoken poetry, and calm, predictable conversations.',
      'Arrival (2016), Nap Index 8/10. Foggy landscapes, restrained dialogue, and sustained ambient sound design.',
    ],
    movieIds: ['07', '11', '12', '14', '19', '21', '30', '31', '38', '39', '40', '46'],
    faq: [
      ['What are good bedtime movies for adults?', 'Quiet, slower films you can half-watch: Arrival, Paterson, Columbus and The Straight Story all score 8/10 on the Nap Index for stillness and calm sound.'],
      ['What are the best quiet movies to fall asleep to?', 'Dances with Wolves (9/10) and The Tree of Life (9/10) lead this list for hushed soundscapes and long runtimes, while Paterson, Arrival, and A Ghost Story (8/10) keep dialogue and camera movement restrained. For broader familiar favorites, see our main guide to movies to fall asleep to.'],
      ['Which quiet films have little or no dialogue?', 'All Is Lost is nearly wordless at sea, A Ghost Story relies on long still frames, and Moon and Columbus space out sparse conversations with ambient quiet.'],
      ['Are quiet movies always low stress?', 'No. A restrained visual or audio style can still accompany serious subject matter. Familiarity and personal comfort remain important.'],
      ['How are these movies selected?', 'This list draws from official NapMovies rankings and favors catalog tags connected with quiet, stillness, routine, ambient sound, and slower pacing. Read how the Nap Index works for the full scoring criteria.'],
      ['What if I want warmer cozy or relaxing movies instead of stark stillness?', 'For warm atmosphere, try our cozy movies; for lyrical nature and calm pacing, browse relaxing movies; or see comfort movies for sleep for well-worn rewatches.'],
      ['Can community votes change this list?', 'Community votes will help refine scores, but published scores and rankings change only after owner approval.'],
    ],
  },
  {
    path: '/comfort-movies-for-sleep/',
    output: path.join(distDir, 'comfort-movies-for-sleep', 'index.html'),
    title: 'Comfort Movies to Rewatch and Fall Asleep To | NapMovies',
    description: 'Comfort movies for sleep and quiet nights, ranked by Nap Index for familiar worlds and easy rewatches. Picks include Harry Potter, Moneyball, and WALL-E.',
    h1: 'Comfort movies',
    answer: 'Comfort movies are familiar favorites you can follow without concentrating. Rewatch familiarity, a predictable emotional arc, and a world you enjoy revisiting make them easy to settle into at night.',
    introduction: 'This owner-approved shortlist of comfort movies leans into recognizable worlds, classic rewatches, and reassuring routines. The selections are not guaranteed to make anyone sleep; they are calm, easygoing choices from the NapMovies archive.',
    lead: [
      'Harry Potter (Complete Film Series) (2001), Nap Index 9/10. Familiar wizarding world, warm nostalgia, and easy-to-rejoin chapters.',
      `The Lord of the Rings (Extended Editions Trilogy) (2001), Nap Index 9/10. Reassuring fellowship journey and a ${formatCollectionRuntime('02')} total runtime across the extended trilogy.`,
      'Moneyball (2011), Nap Index 9/10. Low-stakes dialogue rhythm and predictable, comforting routine.',
      'The Shawshank Redemption (1994), Nap Index 9/10. Warm narration, steady pacing, and a classic ending you already know.',
    ],
    movieIds: ['01', '02', '03', '04', '24', '25', '43', '44', '45', '49', '50'],
    faq: [
      ['What are the best comfort movies to rewatch at night?', 'Harry Potter (Complete Film Series), The Lord of the Rings (Extended Editions Trilogy), Moneyball, and The Shawshank Redemption each hold a 9/10 Nap Index in this list, alongside easygoing favorites like WALL-E, The Grand Budapest Hotel, and Finding Nemo.'],
      ['What are the best comfort movies when you are tired or jet-lagged?', 'Familiar rewatches you already know by heart work best when you are overtired or jet-lagged. Harry Potter (Complete Film Series), The Lord of the Rings (Extended Editions Trilogy), Moneyball, and WALL-E let you tune in without tracking a new plot.'],
      ['Why can a familiar comfort movie feel easier at bedtime?', 'A familiar rewatch asks less of your attention because you already know the characters, turns, and ending.'],
      ['What is a comfort pick on NapMovies?', 'It is a community signal that a visitor sees the title as a reassuring rewatch. It does not directly change the official Nap Index.'],
      ['How often do the official rankings change?', 'Community feedback is reviewed weekly. The public ranking changes only when a new snapshot is owner-approved.'],
      ['What if I want cozy, relaxing, quiet, or visually dark movies instead?', 'For warm atmosphere and gentle pacing, explore our cozy movies or relaxing movies. For our main bedtime shortlist, see movies to fall asleep to, browse quiet movies for bedtime for softer soundscapes, or try visually dark movies to fall asleep to for dim lighting.'],
    ],
  },
  {
    path: '/visually-dark-movies-to-fall-asleep-to/',
    output: path.join(distDir, 'visually-dark-movies-to-fall-asleep-to', 'index.html'),
    title: 'Visually Dark Movies to Fall Asleep To | NapMovies',
    description: 'Visually dark movies to fall asleep to with dim lighting, muted palettes, and calm pacing, with no harsh screen glare. Ranked picks include Prisoners, Arrival, and A Ghost Story.',
    h1: 'Visually dark movies to fall asleep to',
    answer: 'Visually dark movies to fall asleep to are pictures with low brightness, a muted palette, and calm pacing. The short list below uses owner-approved NapMovies titles tagged Dark, Muted Colors, Fog, Stillness, Night, Rain, or Slow.',
    introduction: 'Visually dark movies are the ones that keep a dark bedroom dark. Low brightness, muted colors, and steady framing mean the screen avoids sudden white flashes or sunlit cuts while you are drifting off. This owner-approved shortlist from the NapMovies catalog favors dim, atmospheric pictures with calm pacing, not jump-scare horror. Some of these stories are serious, so the best pick is one you already know: a familiar rewatch lets you stop following the plot and let the picture do the work. These are entertainment recommendations for quiet-night viewing, not medical or sleep advice.',
    quickAnswer: 'The best visually dark movies to fall asleep to are Prisoners (9/10), Tinker Tailor Soldier Spy (9/10), Blade Runner 2049 (9/10), and Ad Astra (9/10), followed by Margin Call, Arrival, Moon, Solaris (2002), A Ghost Story, and Blade Runner (Final Cut) at 8/10. They share dim, muted pictures and steady pacing, so the screen stays dark and nothing flashes you awake. Pick one you already know, since familiarity matters more than rank.',
    lead: [
      'Prisoners (2013), Nap Index 9/10. Catalog tags include Dark and Rain.',
      'Tinker Tailor Soldier Spy (2011), Nap Index 9/10. Catalog tags include Muted Colors and Slow.',
      'Blade Runner 2049 (2017), Nap Index 9/10. Catalog tags include Rain and Visuals. Foggy, low-key lighting and a 164-minute runtime with long, unhurried stretches.',
      'Ad Astra (2019), Nap Index 9/10. Catalog tags include Space and Slow. Dark space interiors, hushed narration, and steady pacing between events.',
      'Arrival (2016), Nap Index 8/10. Catalog tags include Quiet and Fog.',
      'Margin Call (2011), Nap Index 8/10. Catalog tags include Dialogue and Night. Late-night office glow, hushed boardroom conversations, and no bright outdoor scenes.',
    ],
    listSeparator: ' - ',
    movieIds: ['29', '18', '06', '10', '17', '07', '11', '12', '14', '05'],
    faq: [
      ['What is the best movie to fall asleep to?', 'The highest Nap Index in the owner-approved archive is 9/10, shared by many titles. In that archive, sorted by score and then by title, A River Runs Through It is first. Its tags include Water and Nature, so it is a familiar outdoor rewatch, not a visually dark movie. For the broader shortlist, see the owner-approved movies to fall asleep to.'],
      ['What is the best scary movie to fall asleep to?', 'NapMovies does not rank jump-scare horror, and no catalog title is tagged horror or scary. The still, slow option on this page is A Ghost Story. Its tags include Stillness and Slow, and its Nap Index is 8/10. Prisoners is the only title tagged Dark, at Nap Index 9/10, and its tags also include Rain. For lower-key pacing, see quiet movies for bedtime.'],
      ['What are some good dark movies?', 'Catalog tags that match a dark or muted picture include Dark on Prisoners (Nap Index 9/10), Muted Colors and Slow on Tinker Tailor Soldier Spy (9/10), Rain and Visuals on Blade Runner 2049 (9/10), Space and Slow on Ad Astra (9/10), Night on Margin Call (8/10), and Fog on Arrival (8/10). A Ghost Story (8/10) has tags that include Stillness and Slow, and Blade Runner (Final Cut) (8/10) is tagged Atmospheric. Moon (8/10, tags include Isolation and Ambient) and Solaris (2002) (8/10, tags include Space and Dreamlike) are on this page as well. When a familiar story matters more than a dim image, see familiar comfort movies for sleep.'],
      ['What makes low light movies with dark lighting easier to fall asleep to?', 'Low light movies with dark lighting avoid sudden white flashes and bright cuts that light up a dark bedroom. Dim palettes, steady framing, and quiet stretches make it easier to keep a screen on at low brightness without harsh glare.'],
      ['Can I watch these visually dark movies on Netflix or other streaming services?', 'Streaming availability on Netflix, Prime Video, Max, and other services rotates by region and month. NapMovies is an editorial guide and does not host or stream films, so check your current streaming app for titles like Prisoners, Arrival, and A Ghost Story.'],
      ['Are these sleep recommendations medical advice?', 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.'],
      ['What is the best visually dark movie to fall asleep to?', 'Prisoners (2013) is the strongest pick: it is the only catalog title tagged Dark, it holds a 9/10 Nap Index, and its rain-soaked, low-light picture stays dim from start to finish. Tinker Tailor Soldier Spy (2011), Blade Runner 2049 (2017), and Ad Astra (2019) are the other 9/10 picks on this page. If you already know one of them, pick the familiar one, because a rewatch you know by heart beats a higher-ranked title you have never seen.'],
      ['Do visually dark movies have to be sad or scary?', 'No. Dark describes the picture, meaning low brightness and a muted palette, not the mood. NapMovies does not rank jump-scare horror, and no catalog title is tagged horror or scary. Arrival and A Ghost Story are quiet and reflective rather than frightening, and Moon is a calm, slow character study. Pick a title whose story you are comfortable with, not just the dimmest image. For slower pacing with the same calm picture, see low stimulation movies for adults.'],
      ['Which visually dark movies are the longest?', 'Blade Runner 2049 (2017) runs 164 minutes and Prisoners (2013) runs 153 minutes, both at 9/10 on the Nap Index. Long runtimes help at bedtime: you can drift off and pick the story up again tomorrow instead of choosing another title. Tinker Tailor Soldier Spy (127 minutes) and Ad Astra (123 minutes) are the next longest on this page.'],
      ['How is this list different from quiet movies for bedtime?', 'This page is about the picture: low brightness, muted colors, and dim lighting that keeps a dark bedroom dark. Quiet movies for bedtime is about the sound: still shots, soft dialogue, and steady ambient audio. The two lists overlap on titles like Arrival and A Ghost Story, so a movie on both lists is dark and quiet. If you want warmth instead of dimness, try cozy movies.'],
    ],
  },
  {
    path: '/low-stimulation-movies/',
    output: path.join(distDir, 'low-stimulation-movies', 'index.html'),
    title: 'Low Stimulation Movies for Adults | NapMovies',
    description: 'Low stimulation movies for adults with slow pacing, still framing, and steady sound for winding down or falling asleep. Owner-approved picks from NapMovies.',
    h1: 'Low stimulation movies for adults',
    answer: 'Low stimulation movies for adults use slow pacing, long static shots, soft visuals, and steady sound instead of rapid cuts, loud spikes, or constant plot urgency.',
    introduction: 'Most lists of low stimulation movies focus on kids or toddlers. This owner-approved shortlist from the NapMovies archive is built for adults winding down after a loud day or looking for calm, low-sensory-load films to fall asleep to.',
    lead: [
      'Paterson (2016), Nap Index 8/10. Catalog tags include Poetry and Routine.',
      'The Straight Story (1999), Nap Index 8/10. Catalog tags include Countryside and Slow.',
      'Columbus (2017), Nap Index 8/10. Catalog tags include Architecture and Stillness.',
      'Her (2013), Nap Index 9/10. Catalog tags include Soft Colors and Melancholy.',
    ],
    listSeparator: ' - ',
    movieIds: ['39', '40', '38', '14', '10', '13', '18', '20', '36', '11', '45'],
    faq: [
      ['What makes a movie low stimulation for adults?', 'Low stimulation movies for adults rely on unhurried editing, longer takes, predictable audio levels, and softer color palettes. They avoid rapid cutting, harsh flashes, and sudden volume spikes so your attention can settle.'],
      ['Are low stimulation movies only for toddlers and kids?', 'No. While many online lists focus on low-stimulation kids shows, adults also look for calm, low-sensory movies to decompress at night or drift off to sleep. Every pick on this page is selected from the NapMovies adult-friendly archive.'],
      ['What is the best low stimulation movie to fall asleep to?', 'Ad Astra, Tinker Tailor Soldier Spy, Her, and A River Runs Through It each score 9/10 on the Nap Index, while Paterson, The Straight Story, and Columbus (8/10) are especially steady in pace and tone. If dim lighting matters most, see our visually dark movies to fall asleep to.'],
      ['How do low stimulation movies differ from cozy or comfort movies?', 'Low stimulation movies prioritize sensory calm, slower cuts, and quieter sound, while comfort and cozy picks lean more on emotional warmth and nostalgia. For familiar favorites, browse comfort movies for sleep or cozy movies.'],
      ['Are these sleep recommendations medical advice?', 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.'],
    ],
  },
  {
    path: '/cozy-movies/',
    output: path.join(distDir, 'cozy-movies', 'index.html'),
    title: 'Best Cozy Movies for Quiet Nights & Sleep | NapMovies',
    description: 'Cozy movies for quiet nights, rainy evenings, and winding down, ranked by Nap Index for warm worlds and gentle pacing. Picks include Harry Potter and Paterson.',
    h1: 'Cozy movies',
    answer: 'Cozy movies pair inviting worlds, warm or soft palettes, and unhurried storytelling so you can settle in for a quiet evening without feeling on edge.',
    introduction: 'This owner-approved shortlist from the NapMovies archive gathers warm, atmospheric, and character-driven films suited for rainy evenings, slow weekends, and winding down before bed.',
    lead: [
      'Harry Potter (Complete Film Series) (2001), Nap Index 9/10. Warm Hogwarts atmosphere, familiar magic, and gentle scoring.',
      'The Grand Budapest Hotel (2014), Nap Index 8/10. Storybook symmetry, pastel warmth, and whimsical, comforting storytelling.',
      'Paterson (2016), Nap Index 8/10. Quiet everyday routine, warm neighborhood cafés, and gentle spoken poetry.',
      'Her (2013), Nap Index 9/10. Soft warm color palette, intimate conversations, and a soothing ambient score.',
    ],
    listSeparator: ' - ',
    movieIds: ['01', '03', '49', '44', '39', '20', '47', '48', '23', '36'],
    faq: [
      ['What makes a movie feel cozy?', 'Cozy movies combine inviting settings, gentle visual warmth, likable characters, and a steady rhythm that lets you relax into the atmosphere instead of bracing for plot twists.'],
      ['What are the best cozy movies for a quiet or rainy night?', 'Harry Potter (Complete Film Series), The Hobbit (Complete Trilogy), Fantastic Beasts and Where to Find Them, Her, and A River Runs Through It each hold a 9/10 Nap Index. The Grand Budapest Hotel, Paterson, and Before Sunrise (8/10) bring smaller-scale warmth.'],
      ['How are cozy movies different from comfort movies?', 'Cozy movies focus on warm atmosphere and inviting settings, while comfort movies rely most on personal rewatch familiarity. If you want well-worn favorites you already know by heart, see our comfort movies for sleep.'],
      ['What if I want something quieter or built specifically for drifting off?', 'Browse our main list of movies to fall asleep to, explore quiet movies for bedtime for softer soundscapes, or try relaxing movies for calm nature and slower pacing.'],
      ['Are these sleep recommendations medical advice?', 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.'],
    ],
  },
  {
    path: '/relaxing-movies/',
    output: path.join(distDir, 'relaxing-movies', 'index.html'),
    title: 'Best Relaxing Movies to Unwind & Sleep To | NapMovies',
    description: 'Relaxing movies and calming films to unwind at night, ranked by Nap Index for nature, gentle pacing, and steady sound. Picks include A River Runs Through It.',
    h1: 'Relaxing movies',
    answer: 'Relaxing movies keep a calm rhythm, soothing soundscapes, and spacious visuals so you can unwind after a long day without frantic editing or sudden tension spikes.',
    introduction: 'These owner-approved calming movies from the NapMovies archive highlight nature, water, gentle storytelling, and unhurried pacing for quiet-night viewing.',
    lead: [
      'A River Runs Through It (1992), Nap Index 9/10. Flowing water, Montana landscapes, and calm, lyrical narration.',
      'Out of Africa (1985), Nap Index 9/10. Sweeping nature vistas, unhurried 161-minute pacing, and a gentle classic score.',
      'Dances with Wolves (1990), Nap Index 9/10. Quiet open plains, natural soundscapes, and a patient 181-minute rhythm.',
      'The Straight Story (1999), Nap Index 8/10. Slow Midwest countryside travel, warm conversations, and zero rushed cuts.',
    ],
    listSeparator: ' - ',
    movieIds: ['36', '35', '31', '32', '15', '34', '37', '50', '40', '38', '39', '19', '26'],
    faq: [
      ['What makes a movie relaxing to watch?', 'Relaxing movies maintain an even pace, natural or gentle sound design, and open visual framing. They let you breathe with the story instead of rushing from one loud beat to the next.'],
      ['What are good calming movies to unwind after a stressful day?', 'A River Runs Through It, Out of Africa, Dances with Wolves, and The Last Samurai (all 9/10 on the Nap Index) pair natural landscapes with lyrical pacing, while Finding Nemo, The Straight Story, and Paterson (8/10) keep the stakes gentle.'],
      ['Are relaxing movies the same as boring movies to fall asleep to?', 'Not necessarily. A relaxing movie is pleasant to watch while you are awake and easy to drift off to without feeling jarring. For our full bedtime shortlist, see movies to fall asleep to, browse quiet movies for bedtime, or try cozy movies for warmer worlds.'],
      ['How does NapMovies rank relaxing movies?', 'Every title comes from the owner-approved NapMovies archive, scored on the Nap Index for pacing, sound consistency, visual stillness, atmosphere, and rewatch comfort. Read how the Nap Index works for the full methodology.'],
      ['Are these sleep recommendations medical advice?', 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.'],
    ],
  },
];

function movieSlug(movie) {
  const base = movie.title
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `movie-${movie.year}`;
}

function distinctiveTags(movie) {
  const generic = new Set(['Familiar', 'Comfort Rewatch', 'Low Stress']);
  const filtered = movie.tags.filter((tag) => !generic.has(tag));
  return filtered.length ? filtered : movie.tags;
}

function similarMoviesFor(movie, count = 4) {
  const targetTags = new Set(distinctiveTags(movie));
  return movies
    .filter((other) => other.id !== movie.id)
    .map((other) => ({
      other,
      overlap: distinctiveTags(other).filter((tag) => targetTags.has(tag)).length,
      scoreDiff: Math.abs(other.napIndex - movie.napIndex),
    }))
    .sort((a, b) => b.overlap - a.overlap || a.scoreDiff - b.scoreDiff || b.other.napIndex - a.other.napIndex || a.other.title.localeCompare(b.other.title))
    .slice(0, count)
    .map((entry) => entry.other);
}

const movieRoutes = movies.map((movie) => {
  const slug = movieSlug(movie);
  const traits = distinctiveTags(movie).join(', ');
  const similar = similarMoviesFor(movie, 4);
  const similarNames = similar.slice(0, 3).map((item) => item.title);
  const runtimeAnswer = movie.duration
    ? `${movie.title} (${movie.year}) runs ${movie.duration} minutes${movie.duration >= 120 ? ', which meets NapMovies’ 2h+ runtime benchmark for drifting off without needing to pick a second film' : ''}.`
    : `Runtime details for ${movie.title} (${movie.year}) vary by edition.`;
  const streamingAnswer = movie.streaming?.length
    ? `As of the latest weekly streaming sync, ${movie.title} is listed on ${movie.streaming.join(', ')} in the US. Catalog availability rotates by region and month, so use the watch links above to confirm.`
    : `Streaming availability for ${movie.title} rotates across Netflix, Prime Video, Max, and other US services. NapMovies does not host or stream films, so check the Prime Video or JustWatch links above for current availability.`;
  const similarAnswer = similarNames.length
    ? `Viewers who like ${movie.title} for quiet nights often pair it with ${similarNames.join(', ')}, which share similar pacing and atmosphere in the NapMovies archive.`
    : 'Browse the full owner-approved NapMovies archive for other familiar, steady-paced films.';
  const titleBase = `${movie.title} (${movie.year}) | NapMovies`;
  const title = titleBase.length <= 60 ? titleBase : `${movie.title} | NapMovies`;
  const description = `${movie.title} (${movie.year}) holds a ${movie.napIndex}/10 Nap Index for ${traits}. See runtime, weekly US streaming availability, and similar quiet-night picks.`;

  return {
    path: `/movies/${slug}/`,
    output: path.join(distDir, 'movies', slug, 'index.html'),
    title,
    description,
    h1: `${movie.title} (${movie.year})`,
    answer: `${movie.title} earns a ${movie.napIndex}/10 Nap Index in the owner-approved NapMovies archive, noted for ${traits} and steady quiet-night rewatchability.`,
    listSeparator: ' - ',
    movie,
    faq: [
      [`Is ${movie.title} good to fall asleep to?`, `${movie.title} (${movie.year}) holds an owner-approved Nap Index of ${movie.napIndex}/10. Catalog tags highlight ${traits}, making it a steady, low-stress quiet-night rewatch when you already know the story.`],
      [`How long is ${movie.title}?`, runtimeAnswer],
      [`Where can I stream ${movie.title} tonight?`, streamingAnswer],
      [`What movies are similar to ${movie.title} to fall asleep to?`, similarAnswer],
    ],
  };
});

const allRoutes = [...routes, ...movieRoutes];

const notFound = {
  path: '/404',
  output: path.join(distDir, '404.html'),
  title: 'Page Not Found | NapMovies',
  description: 'This NapMovies page does not exist. Return to the ranked movie archive or review the Nap Index methodology.',
  h1: 'Page not found',
  answer: 'Return to the NapMovies archive.',
};

const today = new Date().toISOString().slice(0, 10);

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function canonical(routePath) {
  return `${siteOrigin}${routePath}`;
}

function selectedMovies(route) {
  if (!route.movieIds) return [];
  const ids = new Set(route.movieIds);
  return movies.filter((movie) => ids.has(movie.id)).sort((a, b) => b.napIndex - a.napIndex || (a.title < b.title ? -1 : a.title > b.title ? 1 : 0));
}

function itemListJsonLd(route) {
  const selected = selectedMovies(route);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: route.itemListName ?? route.h1,
    description: route.description,
    url: canonical(route.path),
    numberOfItems: selected.length,
    itemListElement: selected.map((movie, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Movie',
        name: movie.title,
        ...(route.path === '/' ? {} : { url: canonical(`/movies/${movieSlug(movie)}/`) }),
        duration: movie.duration ? `PT${movie.duration}M` : undefined,
        additionalProperty: [{ '@type': 'PropertyValue', name: 'Nap Index', value: `${movie.napIndex}/10` }],
        keywords: movie.tags.join(', '),
      },
    })),
  };
}

function movieJsonLd(route) {
  const { movie } = route;
  return {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: movie.title,
    datePublished: String(movie.year),
    url: canonical(route.path),
    duration: movie.duration ? `PT${movie.duration}M` : undefined,
    additionalProperty: [{ '@type': 'PropertyValue', name: 'Nap Index', value: `${movie.napIndex}/10` }],
    keywords: movie.tags.join(', '),
  };
}

function breadcrumbJsonLd(route) {
  if (route.path === '/') return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'NapMovies', item: canonical('/') },
      { '@type': 'ListItem', position: 2, name: route.h1, item: canonical(route.path) },
    ],
  };
}

function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: 'NapMovies',
    alternateName: 'Nap Movies',
    url: canonical('/'),
    ...(logoUrl ? { logo: { '@type': 'ImageObject', url: logoUrl, width: 1200, height: 630 } } : {}),
  };
}

function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: 'NapMovies',
    alternateName: 'Nap Movies',
    url: canonical('/'),
    publisher: { '@id': organizationId },
    creator: { '@id': organizationId },
  };
}

function routeJsonLd(route) {
  const entries = [];
  if (route.path !== '/404') {
    entries.push(organizationJsonLd(), websiteJsonLd());
  }
  entries.push({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: route.h1,
    url: canonical(route.path),
    description: route.description,
    creator: { '@id': organizationId },
    isPartOf: { '@id': websiteId },
  });
  if (route.movie) entries.push(movieJsonLd(route));
  if (route.movieIds) entries.push(itemListJsonLd(route));
  if (route.faq) {
    entries.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
    });
  }
  const breadcrumb = breadcrumbJsonLd(route);
  if (breadcrumb) entries.push(breadcrumb);
  return entries;
}

function headTags(route) {
  const url = canonical(route.path);
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const jsonLd = routeJsonLd(route).map((entry) => `<script type="application/ld+json">${JSON.stringify(entry)}</script>`).join('\n    ');
  return `<!-- SEO_META_START -->
    <link rel="canonical" href="${url}" />
    <meta name="robots" content="${route.path === '/404' ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="NapMovies" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${siteOrigin}/og-napmovies.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="NapMovies ranked archive for quiet-night viewing" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${siteOrigin}/og-napmovies.png" />
    ${jsonLd}
    <!-- SEO_META_END -->`;
}

function relocateAssets(html) {
  const styleMatch = html.match(/<link rel="stylesheet"[^>]*>/);
  const scriptMatch = html.match(/<script type="module"[^>]*><\/script>/);
  let next = html;
  if (styleMatch) next = next.replace(styleMatch[0], '');
  if (scriptMatch) next = next.replace(scriptMatch[0], '');
  if (styleMatch) {
    if (next.includes('<meta charset="UTF-8" />')) {
      next = next.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${styleMatch[0]}`);
    } else {
      next = next.replace('<head>', `<head>\n    ${styleMatch[0]}`);
    }
  }
  if (scriptMatch) next = next.replace('</body>', `    ${scriptMatch[0]}\n  </body>`);
  return next;
}

function renderHtml(route, template) {
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(route.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${escapeHtml(route.description)}" />`);
  html = html.replace(/\s*<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/s, '');
  html = html.replace('</head>', `    ${headTags(route)}\n  </head>`);
  const rendered = render(route.path === '/404' ? '/404' : route.path);
  html = html.replace('<div id="root"></div>', () => `<div id="root" data-ssr="true">${rendered}</div>`);
  return relocateAssets(html);
}

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const templates = {
  home: fs.readFileSync(path.join(distDir, 'index.html'), 'utf8'),
  criteria: fs.readFileSync(path.join(distDir, 'criteria.html'), 'utf8'),
  guide: fs.readFileSync(path.join(distDir, 'guide.html'), 'utf8'),
};

function templateFor(route) {
  if (route.path === '/criteria/') return templates.criteria;
  if (
    route.path === '/movies-to-fall-asleep-to/' ||
    route.path === '/quiet-movies-for-bedtime/' ||
    route.path === '/comfort-movies-for-sleep/' ||
    route.path === '/visually-dark-movies-to-fall-asleep-to/' ||
    route.path === '/low-stimulation-movies/' ||
    route.path === '/cozy-movies/' ||
    route.path === '/relaxing-movies/' ||
    route.path.startsWith('/movies/')
  ) return templates.guide;
  return templates.home;
}

for (const route of [...allRoutes, notFound]) writeFile(route.output, renderHtml(route, templateFor(route)));
fs.rmSync(path.join(distDir, 'criteria.html'), { force: true });
fs.rmSync(path.join(distDir, 'guide.html'), { force: true });

writeFile(path.join(distDir, 'robots.txt'), `User-agent: *\nContent-Signal: ai-train=no, search=yes, ai-input=yes\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
const sitemapRoutes = [...allRoutes, { path: '/privacy/' }, { path: '/terms/' }];
writeFile(path.join(distDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map((route) => `  <url>\n    <loc>${canonical(route.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.path === '/' || route.path.startsWith('/movies/') ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${route.path === '/' ? '1.0' : route.path.startsWith('/movies/') ? '0.7' : route.path === '/privacy/' || route.path === '/terms/' ? '0.3' : '0.8'}</priority>\n  </url>`).join('\n')}\n</urlset>\n`);
writeFile(path.join(distDir, 'llms.txt'), `# NapMovies\n\nNapMovies is an editorial archive of movies for quiet-night viewing. The official Nap Index ranks familiar rewatches using factors such as pacing, sound consistency, visual stillness, atmosphere, runtime, and personal comfort.\n\n## Canonical pages\n- ${canonical('/')} — complete owner-approved ranked archive\n- ${canonical('/movies-to-fall-asleep-to/')} — primary guide\n- ${canonical('/quiet-movies-for-bedtime/')} — lower-key selections\n- ${canonical('/comfort-movies-for-sleep/')} — familiar comfort rewatches\n- ${canonical('/visually-dark-movies-to-fall-asleep-to/')}: dim, muted pictures for falling asleep\n- ${canonical('/low-stimulation-movies/')} — low stimulation movies for adults\n- ${canonical('/cozy-movies/')} — warm, inviting cozy movies\n- ${canonical('/relaxing-movies/')} — calm, unhurried relaxing movies\n- ${canonical('/criteria/')} — Nap Index methodology\n- Individual movie pages are published under ${canonical('/movies/<slug>/')} for all ${movies.length} archive titles.\n\n## Ranking governance\nCommunity votes are advisory signals that will help refine scores. Official scores and rankings change only after owner approval. NapMovies provides entertainment recommendations, not medical or sleep advice.\n`);

// Markdown mirrors for agent discovery (isitagentready.com): one .md per
// route, derived verbatim from the same route data (title, description,
// h1, answer, introduction, FAQs) and the same movie catalog selection
// (selectedMovies over public/movies.json) that produce the HTML pages,
// their ItemList/FAQ JSON-LD, and llms.txt above. The worker in
// worker/index.js serves these on Accept: text/markdown and advertises
// them with a Link rel="alternate" header on the HTML responses.
function markdownPathFor(route) {
  return route.path === '/'
    ? path.join(distDir, 'index.md')
    : path.join(distDir, `${route.path.replace(/^\/+|\/+$/g, '')}.md`);
}

function routeMarkdown(route) {
  const lines = [
    `# ${route.h1}`,
    '',
    `> ${route.answer}`,
    '',
    route.description,
    '',
    `- **Canonical URL:** ${canonical(route.path)}`,
    '',
  ];
  if (route.introduction) lines.push(route.introduction, '');
  if (route.quickAnswer) lines.push(`**Quick answer:** ${route.quickAnswer}`, '');
  if (route.movie) {
    const { movie } = route;
    const facts = [`Nap Index: ${movie.napIndex}/10`, `Year: ${movie.year}`];
    if (movie.duration) facts.push(`Runtime: ${movie.duration} min`);
    if (movie.tags?.length) facts.push(`Tags: ${movie.tags.join(', ')}`);
    if (movie.streaming?.length) facts.push(`US Streaming (synced weekly): ${movie.streaming.join(', ')}`);
    if (movie.consensus?.mentions) {
      const mentionsLabel = movie.consensus.mentions >= 60
        ? '60+'
        : movie.consensus.mentions === 10 && (!movie.consensus.lastSynced || movie.consensus.lastSynced <= '2026-12-09')
          ? '10+'
          : String(movie.consensus.mentions);
      const vibeNote = movie.consensus.vibes?.length ? ` (${movie.consensus.vibes.join(', ')})` : '';
      facts.push(`Community pulse: ${mentionsLabel} recent mentions${vibeNote} as of ${movie.consensus.lastSynced}`);
    }
    lines.push('## Movie profile', '');
    for (const fact of facts) lines.push(`- ${fact}`);
    lines.push('');
  }
  if (route.lead?.length) {
    lines.push('## Short list', '');
    for (const item of route.lead) lines.push(`- ${item}`);
    lines.push('');
  }
  const selected = selectedMovies(route);
  const itemSep = route.listSeparator ?? ' — ';
  if (selected.length) {
    lines.push(`## ${route.itemListName ?? route.h1}`, '');
    if (route.path !== '/') {
      lines.push('| Rank | Movie | Year | Runtime | Sleep vibe | Nap Index |');
      lines.push('| --- | --- | --- | --- | --- | --- |');
      selected.forEach((movie, index) => {
        const runtime = movie.duration ? `${movie.duration} min` : '-';
        const vibe = distinctiveTags(movie).join(', ');
        lines.push(`| ${index + 1} | [${movie.title}](${canonical(`/movies/${movieSlug(movie)}/`)}) | ${movie.year} | ${runtime} | ${vibe} | ${movie.napIndex}/10 |`);
      });
      lines.push('');
    }
    selected.forEach((movie, index) => {
      const details = [`Nap Index ${movie.napIndex}/10`, String(movie.year)];
      if (movie.duration) details.push(`${movie.duration} min`);
      if (movie.tags?.length) details.push(`Tags: ${movie.tags.join(', ')}`);
      lines.push(`${index + 1}. **${movie.title}**${itemSep}${details.join('; ')}`);
    });
    lines.push('');
  }
  if (route.faq?.length) {
    lines.push('## Frequently asked questions', '');
    for (const [question, answer] of route.faq) lines.push(`### ${question}`, '', answer, '');
  }
  lines.push('## Canonical pages', '');
  const linkSep = route.listSeparator ?? ' — ';
  for (const other of routes) lines.push(`- [${other.h1}](${canonical(other.path)})${linkSep}${other.description}`);
  lines.push('', 'NapMovies provides entertainment recommendations, not medical or sleep advice.', '');
  const markdown = `${lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
  if (!markdown.startsWith('# ')) throw new Error(`${route.path}: markdown mirror has no h1, refusing to emit it`);
  if (markdown.length < 300) throw new Error(`${route.path}: markdown mirror too short (${markdown.length} chars), refusing to emit it`);
  return markdown;
}

for (const route of allRoutes) writeFile(markdownPathFor(route), routeMarkdown(route));

writeSecurityHeaders(distDir);
console.log(`Generated SEO assets for ${allRoutes.length} routes (${routes.length} core + ${movieRoutes.length} movies) on napmovies.app`);
