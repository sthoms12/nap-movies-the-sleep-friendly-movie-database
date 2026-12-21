import bundledMovies from '../../public/movies.json';

const movieDurationById = new Map(bundledMovies.map((movie) => [movie.id, movie.duration]));

function formatCollectionRuntime(id: string): string {
  const minutes = movieDurationById.get(id);
  if (!minutes) return 'multi-hour';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0
    ? `${minutes.toLocaleString('en-US')}-minute (${hours}h ${mins}m)`
    : `${minutes.toLocaleString('en-US')}-minute (${hours}h)`;
}

export type GuideSlug =
  | 'movies-to-fall-asleep-to'
  | 'quiet-movies-for-bedtime'
  | 'comfort-movies-for-sleep'
  | 'visually-dark-movies-to-fall-asleep-to'
  | 'low-stimulation-movies'
  | 'cozy-movies'
  | 'relaxing-movies';

export interface GuideLink {
  phrase: string;
  to: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
  links?: GuideLink[];
}

export interface GuideDefinition {
  slug: GuideSlug;
  eyebrow: string;
  title: string;
  answer: string;
  introduction: string;
  quickAnswer?: string;
  selectionNote: string;
  selectionLinks?: GuideLink[];
  lead?: string[];
  questionsFirst?: boolean;
  hideEssentials?: boolean;
  movieIds: string[];
  faq: GuideFaq[];
}

export const guides: GuideDefinition[] = [
  {
    slug: 'movies-to-fall-asleep-to',
    eyebrow: 'Start Here',
    title: 'Movies to fall asleep to',
    answer: 'Movies to nap to are usually familiar rewatches with steady pacing, predictable sound, and a mood you already know.',
    introduction: 'This owner-approved shortlist from the NapMovies catalog favors movies you can rejoin after drifting off. Familiar stories, longer runtimes, and consistent atmosphere carry more weight than conventional movie quality.',
    quickAnswer: 'The best movies to fall asleep to are familiar rewatches with steady pacing and even sound, so nothing jolts you awake. The top Nap Index picks are Harry Potter (complete series), The Lord of the Rings extended trilogy, The Hobbit trilogy, Interstellar and Moneyball, each rated 9/10. Long runtimes help: you can drift off and pick up the story again tomorrow.',
    selectionNote: 'Start with something you already know. Familiarity is personal, so a lower-ranked favorite may work better for your quiet night than the highest-scoring unfamiliar title.',
    lead: [
      `Harry Potter (Complete Film Series) (2001), Nap Index 9/10. Familiar wizarding world, gentle scoring, and a ${formatCollectionRuntime('01')} total runtime across eight films make it an easy rewatch to drift off to.`,
      `The Lord of the Rings (Extended Editions Trilogy) (2001), Nap Index 9/10. A ${formatCollectionRuntime('02')} total runtime across the extended trilogy, warm Shire openings, and a story you already know by heart.`,
      'Moneyball (2011), Nap Index 9/10. Steady conversational rhythm, low-key office and ballpark routine, and no jarring action spikes.',
      'A River Runs Through It (1992), Nap Index 9/10. Soft narration, flowing water, and unhurried nature pacing from start to finish.',
    ],
    movieIds: ['01', '02', '05', '06', '08', '15', '24', '25', '26', '33', '34', '36', '37'],
    faq: [
      { question: 'What should I watch while I fall asleep?', answer: 'A movie you have already seen, with a calm soundtrack and no sudden loud scenes. Rewatches work because your brain does not need to follow the plot. Start with the Nap Index top picks above.' },
      { question: 'What are some good sleeper movies?', answer: 'Sleeper movies are slow, low-stakes films with soft sound. On NapMovies the highest rated are the Harry Potter series, The Lord of the Rings extended trilogy and A River Runs Through It.' },
      {
        question: 'What are good movies to watch before bed?',
        answer: 'Pick something familiar and visually calm, with dialogue at an even volume. See the quiet bedtime and visually dark lists for lower-key choices.',
        links: [
          { phrase: 'quiet bedtime', to: '/quiet-movies-for-bedtime/' },
          { phrase: 'visually dark', to: '/visually-dark-movies-to-fall-asleep-to/' },
        ],
      },
      { question: 'Are sleepy movies the same as boring movies?', answer: 'No. A good sleepy movie is one you like but know well, so it is calming rather than dull.' },
      { question: 'What makes a movie good to fall asleep to?', answer: 'NapMovies looks for familiar stories, steady pacing, manageable sound changes, visual calm, and enough runtime to avoid choosing another title quickly.' },
      { question: 'Does the highest Nap Index work for everyone?', answer: 'No. The Nap Index is an editorial guide, and your own familiarity with a movie can matter more than its position.' },
      { question: 'Are these sleep recommendations medical advice?', answer: 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.' },
      { question: 'What is the best Harry Potter movie to fall asleep to?', answer: 'Harry Potter (Complete Film Series) sits at number 2 on this list with a Nap Index of 9/10. The familiar wizarding world, gentle scoring, and a story you already know make it one of the strongest comfort rewatches in the archive.' },
      { question: 'What is a good movie to fall asleep to when your brain is tired?', answer: 'Start with a familiar rewatch that needs zero mental effort: Harry Potter (Complete Film Series), Moneyball, or The Shawshank Redemption (all 9/10 on the Nap Index) keep dialogue and pacing steady so you can drift off mid-scene.' },
      {
        question: 'What are the best quiet movies to fall asleep to if I want minimal dialogue?',
        answer: 'For slower scenes, hushed soundscapes, and restrained dialogue, browse our quiet movies for bedtime — including Dances with Wolves, The Tree of Life, Arrival, and Paterson.',
        links: [{ phrase: 'quiet movies for bedtime', to: '/quiet-movies-for-bedtime/' }],
      },
      {
        question: 'Should I pick a comfort, cozy, or relaxing movie to fall asleep to?',
        answer: 'Choose comfort movies for sleep when rewatch familiarity matters most, cozy movies for warm and inviting worlds, or relaxing movies for calm nature and unhurried pacing.',
        links: [
          { phrase: 'comfort movies for sleep', to: '/comfort-movies-for-sleep/' },
          { phrase: 'cozy movies', to: '/cozy-movies/' },
          { phrase: 'relaxing movies', to: '/relaxing-movies/' },
        ],
      },
      {
        question: 'Looking for visually dark or lower-brightness movies to fall asleep to?',
        answer: 'If bright screen glare keeps you awake, browse our visually dark movies to fall asleep to for dim, muted picks, or see familiar comfort movies for sleep if you prefer cozy rewatches.',
        links: [
          { phrase: 'visually dark movies to fall asleep to', to: '/visually-dark-movies-to-fall-asleep-to/' },
          { phrase: 'familiar comfort movies for sleep', to: '/comfort-movies-for-sleep/' },
        ],
      },
    ],
  },
  {
    slug: 'quiet-movies-for-bedtime',
    eyebrow: 'Lower-Key Picks',
    title: 'Quiet movies for bedtime',
    answer: 'Quiet movies for bedtime are films with still shots, soft dialogue and steady ambient sound, so they wind you down instead of waking you up. The top Nap Index quiet picks are Arrival, Moon, Solaris (2002), A Ghost Story and The Tree of Life. Each scores 8/10 or higher on the Nap Index and has long, calm stretches.',
    introduction: 'These official-catalog bedtime movies emphasize stillness, atmosphere, routine, and quieter stretches. Some contain serious themes, so the best choice is a title whose story and sound profile you already know.',
    selectionNote: '“Quiet” describes the overall viewing texture, not a promise that every scene is soft. Check the title first if sudden or intense moments are a concern.',
    lead: [
      'Dances with Wolves (1990), Nap Index 9/10. Long 181-minute runtime, quiet frontier soundscapes, and unhurried nature scenes.',
      'The Tree of Life (2011), Nap Index 9/10. Whispered narration, hushed score, and slow cosmic imagery with minimal sudden noise.',
      'Paterson (2016), Nap Index 8/10. Gentle daily routine, soft spoken poetry, and calm, predictable conversations.',
      'Arrival (2016), Nap Index 8/10. Foggy landscapes, restrained dialogue, and sustained ambient sound design.',
    ],
    movieIds: ['07', '11', '12', '14', '19', '21', '30', '31', '38', '39', '40', '46'],
    faq: [
      {
        question: 'What are good bedtime movies for adults?',
        answer: 'Quiet, slower films you can half-watch: Arrival, Paterson, Columbus and The Straight Story all score 8/10 on the Nap Index for stillness and calm sound.',
      },
      {
        question: 'What are the best quiet movies to fall asleep to?',
        answer: 'Dances with Wolves (9/10) and The Tree of Life (9/10) lead this list for hushed soundscapes and long runtimes, while Paterson, Arrival, and A Ghost Story (8/10) keep dialogue and camera movement restrained. For broader familiar favorites, see our main guide to movies to fall asleep to.',
        links: [{ phrase: 'movies to fall asleep to', to: '/movies-to-fall-asleep-to/' }],
      },
      {
        question: 'Which quiet films have little or no dialogue?',
        answer: 'All Is Lost is nearly wordless at sea, A Ghost Story relies on long still frames, and Moon and Columbus space out sparse conversations with ambient quiet.',
      },
      { question: 'Are quiet movies always low stress?', answer: 'No. A restrained visual or audio style can still accompany serious subject matter. Familiarity and personal comfort remain important.' },
      {
        question: 'How are these movies selected?',
        answer: 'This list draws from official NapMovies rankings and favors catalog tags connected with quiet, stillness, routine, ambient sound, and slower pacing. Read how the Nap Index works for the full scoring criteria.',
        links: [{ phrase: 'how the Nap Index works', to: '/criteria/' }],
      },
      {
        question: 'What if I want warmer cozy or relaxing movies instead of stark stillness?',
        answer: 'For warm atmosphere, try our cozy movies; for lyrical nature and calm pacing, browse relaxing movies; or see comfort movies for sleep for well-worn rewatches.',
        links: [
          { phrase: 'cozy movies', to: '/cozy-movies/' },
          { phrase: 'relaxing movies', to: '/relaxing-movies/' },
          { phrase: 'comfort movies for sleep', to: '/comfort-movies-for-sleep/' },
        ],
      },
      { question: 'Can community votes change this list?', answer: 'Community votes will help refine scores, but published scores and rankings change only after owner approval.' },
    ],
  },
  {
    slug: 'comfort-movies-for-sleep',
    eyebrow: 'Familiar Favorites',
    title: 'Comfort movies',
    answer: 'Comfort movies are familiar favorites you can follow without concentrating. Rewatch familiarity, a predictable emotional arc, and a world you enjoy revisiting make them easy to settle into at night.',
    introduction: 'This owner-approved shortlist of comfort movies leans into recognizable worlds, classic rewatches, and reassuring routines. The selections are not guaranteed to make anyone sleep; they are calm, easygoing choices from the NapMovies archive.',
    selectionNote: 'Choose the comfort movie you know best, even if it is not number one. The reassurance of knowing what happens next is the point of this list.',
    lead: [
      'Harry Potter (Complete Film Series) (2001), Nap Index 9/10. Familiar wizarding world, warm nostalgia, and easy-to-rejoin chapters.',
      `The Lord of the Rings (Extended Editions Trilogy) (2001), Nap Index 9/10. Reassuring fellowship journey and a ${formatCollectionRuntime('02')} total runtime across the extended trilogy.`,
      'Moneyball (2011), Nap Index 9/10. Low-stakes dialogue rhythm and predictable, comforting routine.',
      'The Shawshank Redemption (1994), Nap Index 9/10. Warm narration, steady pacing, and a classic ending you already know.',
    ],
    movieIds: ['01', '02', '03', '04', '24', '25', '43', '44', '45', '49', '50'],
    faq: [
      { question: 'What are the best comfort movies to rewatch at night?', answer: 'Harry Potter (Complete Film Series), The Lord of the Rings (Extended Editions Trilogy), Moneyball, and The Shawshank Redemption each hold a 9/10 Nap Index in this list, alongside easygoing favorites like WALL-E, The Grand Budapest Hotel, and Finding Nemo.' },
      { question: 'What are the best comfort movies when you are tired or jet-lagged?', answer: 'Familiar rewatches you already know by heart work best when you are overtired or jet-lagged. Harry Potter (Complete Film Series), The Lord of the Rings (Extended Editions Trilogy), Moneyball, and WALL-E let you tune in without tracking a new plot.' },
      { question: 'Why can a familiar comfort movie feel easier at bedtime?', answer: 'A familiar rewatch asks less of your attention because you already know the characters, turns, and ending.' },
      { question: 'What is a comfort pick on NapMovies?', answer: 'It is a community signal that a visitor sees the title as a reassuring rewatch. It does not directly change the official Nap Index.' },
      { question: 'How often do the official rankings change?', answer: 'Community feedback is reviewed weekly. The public ranking changes only when a new snapshot is owner-approved.' },
      {
        question: 'What if I want cozy, relaxing, quiet, or visually dark movies instead?',
        answer: 'For warm atmosphere and gentle pacing, explore our cozy movies or relaxing movies. For our main bedtime shortlist, see movies to fall asleep to, browse quiet movies for bedtime for softer soundscapes, or try visually dark movies to fall asleep to for dim lighting.',
        links: [
          { phrase: 'cozy movies', to: '/cozy-movies/' },
          { phrase: 'relaxing movies', to: '/relaxing-movies/' },
          { phrase: 'movies to fall asleep to', to: '/movies-to-fall-asleep-to/' },
          { phrase: 'quiet movies for bedtime', to: '/quiet-movies-for-bedtime/' },
          { phrase: 'visually dark movies to fall asleep to', to: '/visually-dark-movies-to-fall-asleep-to/' },
        ],
      },
    ],
  },
  {
    slug: 'visually-dark-movies-to-fall-asleep-to',
    eyebrow: 'Dim & Muted Picks',
    title: 'Visually dark movies to fall asleep to',
    answer: 'Visually dark movies to fall asleep to are pictures with low brightness, a muted palette, and calm pacing. The short list below uses owner-approved NapMovies titles tagged Dark, Muted Colors, Fog, Stillness, Night, Rain, or Slow.',
    introduction: 'Visually dark movies are the ones that keep a dark bedroom dark. Low brightness, muted colors, and steady framing mean the screen avoids sudden white flashes or sunlit cuts while you are drifting off. This owner-approved shortlist from the NapMovies catalog favors dim, atmospheric pictures with calm pacing, not jump-scare horror. Some of these stories are serious, so the best pick is one you already know: a familiar rewatch lets you stop following the plot and let the picture do the work. These are entertainment recommendations for quiet-night viewing, not medical or sleep advice.',
    quickAnswer: 'The best visually dark movies to fall asleep to are Prisoners (9/10), Tinker Tailor Soldier Spy (9/10), Blade Runner 2049 (9/10), and Ad Astra (9/10), followed by Margin Call, Arrival, Moon, Solaris (2002), A Ghost Story, and Blade Runner (Final Cut) at 8/10. They share dim, muted pictures and steady pacing, so the screen stays dark and nothing flashes you awake. Pick one you already know, since familiarity matters more than rank.',
    selectionNote: 'Dark describes the picture, not the mood. Some of these stories are serious, so pick a title you already know. Read what visual stillness means in the Nap Index to see one editorial factor behind the score.',
    selectionLinks: [{ phrase: 'what visual stillness means in the Nap Index', to: '/criteria/' }],
    lead: [
      'Prisoners (2013), Nap Index 9/10. Catalog tags include Dark and Rain.',
      'Tinker Tailor Soldier Spy (2011), Nap Index 9/10. Catalog tags include Muted Colors and Slow.',
      'Blade Runner 2049 (2017), Nap Index 9/10. Catalog tags include Rain and Visuals. Foggy, low-key lighting and a 164-minute runtime with long, unhurried stretches.',
      'Ad Astra (2019), Nap Index 9/10. Catalog tags include Space and Slow. Dark space interiors, hushed narration, and steady pacing between events.',
      'Arrival (2016), Nap Index 8/10. Catalog tags include Quiet and Fog.',
      'Margin Call (2011), Nap Index 8/10. Catalog tags include Dialogue and Night. Late-night office glow, hushed boardroom conversations, and no bright outdoor scenes.',
    ],
    questionsFirst: true,
    hideEssentials: true,
    movieIds: ['29', '18', '06', '10', '17', '07', '11', '12', '14', '05'],
    faq: [
      {
        question: 'What is the best movie to fall asleep to?',
        answer: 'The highest Nap Index in the owner-approved archive is 9/10, shared by many titles. In that archive, sorted by score and then by title, A River Runs Through It is first. Its tags include Water and Nature, so it is a familiar outdoor rewatch, not a visually dark movie. For the broader shortlist, see the owner-approved movies to fall asleep to.',
        links: [{ phrase: 'owner-approved movies to fall asleep to', to: '/movies-to-fall-asleep-to/' }],
      },
      {
        question: 'What is the best scary movie to fall asleep to?',
        answer: 'NapMovies does not rank jump-scare horror, and no catalog title is tagged horror or scary. The still, slow option on this page is A Ghost Story. Its tags include Stillness and Slow, and its Nap Index is 8/10. Prisoners is the only title tagged Dark, at Nap Index 9/10, and its tags also include Rain. For lower-key pacing, see quiet movies for bedtime.',
        links: [{ phrase: 'quiet movies for bedtime', to: '/quiet-movies-for-bedtime/' }],
      },
      {
        question: 'What are some good dark movies?',
        answer: 'Catalog tags that match a dark or muted picture include Dark on Prisoners (Nap Index 9/10), Muted Colors and Slow on Tinker Tailor Soldier Spy (9/10), Rain and Visuals on Blade Runner 2049 (9/10), Space and Slow on Ad Astra (9/10), Night on Margin Call (8/10), and Fog on Arrival (8/10). A Ghost Story (8/10) has tags that include Stillness and Slow, and Blade Runner (Final Cut) (8/10) is tagged Atmospheric. Moon (8/10, tags include Isolation and Ambient) and Solaris (2002) (8/10, tags include Space and Dreamlike) are on this page as well. When a familiar story matters more than a dim image, see familiar comfort movies for sleep.',
        links: [{ phrase: 'familiar comfort movies for sleep', to: '/comfort-movies-for-sleep/' }],
      },
      {
        question: 'What makes low light movies with dark lighting easier to fall asleep to?',
        answer: 'Low light movies with dark lighting avoid sudden white flashes and bright cuts that light up a dark bedroom. Dim palettes, steady framing, and quiet stretches make it easier to keep a screen on at low brightness without harsh glare.',
      },
      {
        question: 'Can I watch these visually dark movies on Netflix or other streaming services?',
        answer: 'Streaming availability on Netflix, Prime Video, Max, and other services rotates by region and month. NapMovies is an editorial guide and does not host or stream films, so check your current streaming app for titles like Prisoners, Arrival, and A Ghost Story.',
      },
      {
        question: 'Are these sleep recommendations medical advice?',
        answer: 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.',
      },
      {
        question: 'What is the best visually dark movie to fall asleep to?',
        answer: 'Prisoners (2013) is the strongest pick: it is the only catalog title tagged Dark, it holds a 9/10 Nap Index, and its rain-soaked, low-light picture stays dim from start to finish. Tinker Tailor Soldier Spy (2011), Blade Runner 2049 (2017), and Ad Astra (2019) are the other 9/10 picks on this page. If you already know one of them, pick the familiar one, because a rewatch you know by heart beats a higher-ranked title you have never seen.',
      },
      {
        question: 'Do visually dark movies have to be sad or scary?',
        answer: 'No. Dark describes the picture, meaning low brightness and a muted palette, not the mood. NapMovies does not rank jump-scare horror, and no catalog title is tagged horror or scary. Arrival and A Ghost Story are quiet and reflective rather than frightening, and Moon is a calm, slow character study. Pick a title whose story you are comfortable with, not just the dimmest image. For slower pacing with the same calm picture, see low stimulation movies for adults.',
        links: [{ phrase: 'low stimulation movies for adults', to: '/low-stimulation-movies/' }],
      },
      {
        question: 'Which visually dark movies are the longest?',
        answer: 'Blade Runner 2049 (2017) runs 164 minutes and Prisoners (2013) runs 153 minutes, both at 9/10 on the Nap Index. Long runtimes help at bedtime: you can drift off and pick the story up again tomorrow instead of choosing another title. Tinker Tailor Soldier Spy (127 minutes) and Ad Astra (123 minutes) are the next longest on this page.',
      },
      {
        question: 'How is this list different from quiet movies for bedtime?',
        answer: 'This page is about the picture: low brightness, muted colors, and dim lighting that keeps a dark bedroom dark. Quiet movies for bedtime is about the sound: still shots, soft dialogue, and steady ambient audio. The two lists overlap on titles like Arrival and A Ghost Story, so a movie on both lists is dark and quiet. If you want warmth instead of dimness, try cozy movies.',
        links: [
          { phrase: 'quiet movies for bedtime', to: '/quiet-movies-for-bedtime/' },
          { phrase: 'cozy movies', to: '/cozy-movies/' },
        ],
      },
    ],
  },
  {
    slug: 'low-stimulation-movies',
    eyebrow: 'Adult & Sleep Picks',
    title: 'Low stimulation movies for adults',
    answer: 'Low stimulation movies for adults use slow pacing, long static shots, soft visuals, and steady sound instead of rapid cuts, loud spikes, or constant plot urgency.',
    introduction: 'Most lists of low stimulation movies focus on kids or toddlers. This owner-approved shortlist from the NapMovies archive is built for adults winding down after a loud day or looking for calm, low-sensory-load films to fall asleep to.',
    selectionNote: 'Low stimulation refers to editing pace, visual calm, and sound consistency rather than light themes alone. Pick a title whose mood you already feel comfortable with.',
    lead: [
      'Paterson (2016), Nap Index 8/10. Catalog tags include Poetry and Routine.',
      'The Straight Story (1999), Nap Index 8/10. Catalog tags include Countryside and Slow.',
      'Columbus (2017), Nap Index 8/10. Catalog tags include Architecture and Stillness.',
      'Her (2013), Nap Index 9/10. Catalog tags include Soft Colors and Melancholy.',
    ],
    movieIds: ['39', '40', '38', '14', '10', '13', '18', '20', '36', '11', '45'],
    faq: [
      {
        question: 'What makes a movie low stimulation for adults?',
        answer: 'Low stimulation movies for adults rely on unhurried editing, longer takes, predictable audio levels, and softer color palettes. They avoid rapid cutting, harsh flashes, and sudden volume spikes so your attention can settle.',
      },
      {
        question: 'Are low stimulation movies only for toddlers and kids?',
        answer: 'No. While many online lists focus on low-stimulation kids shows, adults also look for calm, low-sensory movies to decompress at night or drift off to sleep. Every pick on this page is selected from the NapMovies adult-friendly archive.',
      },
      {
        question: 'What is the best low stimulation movie to fall asleep to?',
        answer: 'Ad Astra, Tinker Tailor Soldier Spy, Her, and A River Runs Through It each score 9/10 on the Nap Index, while Paterson, The Straight Story, and Columbus (8/10) are especially steady in pace and tone. If dim lighting matters most, see our visually dark movies to fall asleep to.',
        links: [{ phrase: 'visually dark movies to fall asleep to', to: '/visually-dark-movies-to-fall-asleep-to/' }],
      },
      {
        question: 'How do low stimulation movies differ from cozy or comfort movies?',
        answer: 'Low stimulation movies prioritize sensory calm, slower cuts, and quieter sound, while comfort and cozy picks lean more on emotional warmth and nostalgia. For familiar favorites, browse comfort movies for sleep or cozy movies.',
        links: [
          { phrase: 'comfort movies for sleep', to: '/comfort-movies-for-sleep/' },
          { phrase: 'cozy movies', to: '/cozy-movies/' },
        ],
      },
      {
        question: 'Are these sleep recommendations medical advice?',
        answer: 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.',
      },
    ],
  },
  {
    slug: 'cozy-movies',
    eyebrow: 'Warm & Inviting Picks',
    title: 'Cozy movies',
    answer: 'Cozy movies pair inviting worlds, warm or soft palettes, and unhurried storytelling so you can settle in for a quiet evening without feeling on edge.',
    introduction: 'This owner-approved shortlist from the NapMovies archive gathers warm, atmospheric, and character-driven films suited for rainy evenings, slow weekends, and winding down before bed.',
    selectionNote: 'Coziness is personal. Some viewers prefer magical escapism like Harry Potter or The Hobbit, while others prefer everyday warmth like Paterson or Before Sunrise.',
    lead: [
      'Harry Potter (Complete Film Series) (2001), Nap Index 9/10. Warm Hogwarts atmosphere, familiar magic, and gentle scoring.',
      'The Grand Budapest Hotel (2014), Nap Index 8/10. Storybook symmetry, pastel warmth, and whimsical, comforting storytelling.',
      'Paterson (2016), Nap Index 8/10. Quiet everyday routine, warm neighborhood cafés, and gentle spoken poetry.',
      'Her (2013), Nap Index 9/10. Soft warm color palette, intimate conversations, and a soothing ambient score.',
    ],
    movieIds: ['01', '03', '49', '44', '39', '20', '47', '48', '23', '36'],
    faq: [
      {
        question: 'What makes a movie feel cozy?',
        answer: 'Cozy movies combine inviting settings, gentle visual warmth, likable characters, and a steady rhythm that lets you relax into the atmosphere instead of bracing for plot twists.',
      },
      {
        question: 'What are the best cozy movies for a quiet or rainy night?',
        answer: 'Harry Potter (Complete Film Series), The Hobbit (Complete Trilogy), Fantastic Beasts and Where to Find Them, Her, and A River Runs Through It each hold a 9/10 Nap Index. The Grand Budapest Hotel, Paterson, and Before Sunrise (8/10) bring smaller-scale warmth.',
      },
      {
        question: 'How are cozy movies different from comfort movies?',
        answer: 'Cozy movies focus on warm atmosphere and inviting settings, while comfort movies rely most on personal rewatch familiarity. If you want well-worn favorites you already know by heart, see our comfort movies for sleep.',
        links: [{ phrase: 'comfort movies for sleep', to: '/comfort-movies-for-sleep/' }],
      },
      {
        question: 'What if I want something quieter or built specifically for drifting off?',
        answer: 'Browse our main list of movies to fall asleep to, explore quiet movies for bedtime for softer soundscapes, or try relaxing movies for calm nature and slower pacing.',
        links: [
          { phrase: 'movies to fall asleep to', to: '/movies-to-fall-asleep-to/' },
          { phrase: 'quiet movies for bedtime', to: '/quiet-movies-for-bedtime/' },
          { phrase: 'relaxing movies', to: '/relaxing-movies/' },
        ],
      },
      {
        question: 'Are these sleep recommendations medical advice?',
        answer: 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.',
      },
    ],
  },
  {
    slug: 'relaxing-movies',
    eyebrow: 'Calm & Unhurried Picks',
    title: 'Relaxing movies',
    answer: 'Relaxing movies keep a calm rhythm, soothing soundscapes, and spacious visuals so you can unwind after a long day without frantic editing or sudden tension spikes.',
    introduction: 'These owner-approved calming movies from the NapMovies archive highlight nature, water, gentle storytelling, and unhurried pacing for quiet-night viewing.',
    selectionNote: 'Relaxing does not mean uneventful. Some of these films span sweeping landscapes or bittersweet stories, so start with a mood that helps you decompress.',
    lead: [
      'A River Runs Through It (1992), Nap Index 9/10. Flowing water, Montana landscapes, and calm, lyrical narration.',
      'Out of Africa (1985), Nap Index 9/10. Sweeping nature vistas, unhurried 161-minute pacing, and a gentle classic score.',
      'Dances with Wolves (1990), Nap Index 9/10. Quiet open plains, natural soundscapes, and a patient 181-minute rhythm.',
      'The Straight Story (1999), Nap Index 8/10. Slow Midwest countryside travel, warm conversations, and zero rushed cuts.',
    ],
    movieIds: ['36', '35', '31', '32', '15', '34', '37', '50', '40', '38', '39', '19', '26'],
    faq: [
      {
        question: 'What makes a movie relaxing to watch?',
        answer: 'Relaxing movies maintain an even pace, natural or gentle sound design, and open visual framing. They let you breathe with the story instead of rushing from one loud beat to the next.',
      },
      {
        question: 'What are good calming movies to unwind after a stressful day?',
        answer: 'A River Runs Through It, Out of Africa, Dances with Wolves, and The Last Samurai (all 9/10 on the Nap Index) pair natural landscapes with lyrical pacing, while Finding Nemo, The Straight Story, and Paterson (8/10) keep the stakes gentle.',
      },
      {
        question: 'Are relaxing movies the same as boring movies to fall asleep to?',
        answer: 'Not necessarily. A relaxing movie is pleasant to watch while you are awake and easy to drift off to without feeling jarring. For our full bedtime shortlist, see movies to fall asleep to, browse quiet movies for bedtime, or try cozy movies for warmer worlds.',
        links: [
          { phrase: 'movies to fall asleep to', to: '/movies-to-fall-asleep-to/' },
          { phrase: 'quiet movies for bedtime', to: '/quiet-movies-for-bedtime/' },
          { phrase: 'cozy movies', to: '/cozy-movies/' },
        ],
      },
      {
        question: 'How does NapMovies rank relaxing movies?',
        answer: 'Every title comes from the owner-approved NapMovies archive, scored on the Nap Index for pacing, sound consistency, visual stillness, atmosphere, and rewatch comfort. Read how the Nap Index works for the full methodology.',
        links: [{ phrase: 'how the Nap Index works', to: '/criteria/' }],
      },
      {
        question: 'Are these sleep recommendations medical advice?',
        answer: 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.',
      },
    ],
  },
];


export const guideBySlug = Object.fromEntries(guides.map((guide) => [guide.slug, guide])) as Record<GuideSlug, GuideDefinition>;
