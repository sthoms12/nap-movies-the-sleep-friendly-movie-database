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
  selectionNote: string;
  selectionLinks?: GuideLink[];
  lead?: string[];
  questionsFirst?: boolean;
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
    selectionNote: 'Start with something you already know. Familiarity is personal, so a lower-ranked favorite may work better for your quiet night than the highest-scoring unfamiliar title.',
    movieIds: ['01', '02', '03', '08', '24', '25', '26', '36'],
    faq: [
      { question: 'What makes a movie good to fall asleep to?', answer: 'NapMovies looks for familiar stories, steady pacing, manageable sound changes, visual calm, and enough runtime to avoid choosing another title quickly.' },
      { question: 'Does the highest Nap Index work for everyone?', answer: 'No. The Nap Index is an editorial guide, and your own familiarity with a movie can matter more than its position.' },
      { question: 'Are these sleep recommendations medical advice?', answer: 'No. NapMovies offers entertainment recommendations for quiet-night viewing, not medical or sleep advice.' },
      { question: 'What is the best Harry Potter movie to fall asleep to?', answer: 'Harry Potter (Complete Film Series) sits at number 2 on this list with a Nap Index of 9/10. The familiar wizarding world, gentle scoring, and a story you already know make it one of the strongest comfort rewatches in the archive.' },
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
    title: 'Quiet bedtime movies',
    answer: 'Quiet bedtime movies tend to use still compositions, long scenes, restrained dialogue, or sustained ambient sound instead of constant cuts and abrupt shifts.',
    introduction: 'These official-catalog bedtime movies emphasize stillness, atmosphere, routine, and quieter stretches. Some contain serious themes, so the best choice is a title whose story and sound profile you already know.',
    selectionNote: '“Quiet” describes the overall viewing texture, not a promise that every scene is soft. Check the title first if sudden or intense moments are a concern.',
    movieIds: ['07', '11', '12', '14', '19', '31', '38', '39', '40', '46'],
    faq: [
      { question: 'Are quiet movies always low stress?', answer: 'No. A restrained visual or audio style can still accompany serious subject matter. Familiarity and personal comfort remain important.' },
      { question: 'How are these movies selected?', answer: 'This list draws from official NapMovies rankings and favors catalog tags connected with quiet, stillness, routine, ambient sound, and slower pacing.' },
      { question: 'Can community votes change this list?', answer: 'Community votes inform the weekly review, but published scores and rankings change only after owner approval.' },
    ],
  },
  {
    slug: 'comfort-movies-for-sleep',
    eyebrow: 'Familiar Favorites',
    title: 'Comfort movies for sleep',
    answer: 'Comfort movies are familiar favorites you can follow without concentrating. Rewatch familiarity, a predictable emotional arc, and a world you enjoy revisiting make them easy to settle into at night.',
    introduction: 'This owner-approved shortlist of comfort movies leans into recognizable worlds, classic rewatches, and reassuring routines. The selections are not guaranteed to make anyone sleep; they are calm, easygoing choices from the NapMovies archive.',
    selectionNote: 'Choose the comfort movie you know best, even if it is not number one. The reassurance of knowing what happens next is the point of this list.',
    movieIds: ['01', '02', '03', '04', '24', '25', '44', '45', '49', '50'],
    faq: [
      { question: 'What are the best comfort movies to rewatch at night?', answer: 'Harry Potter (Complete Film Series), The Lord of the Rings (Extended Editions Trilogy), Moneyball, and The Shawshank Redemption each hold a 9/10 Nap Index in this list, alongside easygoing favorites like WALL-E, The Grand Budapest Hotel, and Finding Nemo.' },
      { question: 'Why can a familiar comfort movie feel easier at bedtime?', answer: 'A familiar rewatch asks less of your attention because you already know the characters, turns, and ending.' },
      { question: 'What is a comfort pick on NapMovies?', answer: 'It is a community signal that a visitor sees the title as a reassuring rewatch. It does not directly change the official Nap Index.' },
      { question: 'How often do the official rankings change?', answer: 'Community feedback is reviewed weekly. The public ranking changes only when a new snapshot is owner-approved.' },
      {
        question: 'What if I want cozy, relaxing, or visually dark movies instead?',
        answer: 'For warm atmosphere and gentle pacing, explore our cozy movies or relaxing movies. For dim lighting that avoids screen glare, see visually dark movies to fall asleep to, or browse low stimulation movies for adults for minimal sensory load.',
        links: [
          { phrase: 'cozy movies', to: '/cozy-movies/' },
          { phrase: 'relaxing movies', to: '/relaxing-movies/' },
          { phrase: 'visually dark movies to fall asleep to', to: '/visually-dark-movies-to-fall-asleep-to/' },
          { phrase: 'low stimulation movies for adults', to: '/low-stimulation-movies/' },
        ],
      },
    ],
  },
  {
    slug: 'visually-dark-movies-to-fall-asleep-to',
    eyebrow: 'Dim & Muted Picks',
    title: 'Visually dark movies to fall asleep to',
    answer: 'Visually dark movies to fall asleep to are pictures with low brightness, a muted palette, and calm pacing. The short list below uses owner-approved NapMovies titles tagged Dark, Muted Colors, Fog, Stillness, or Slow.',
    introduction: 'Start with these owner-approved catalog titles for quiet-night viewing, not as medical or sleep advice.',
    selectionNote: 'Dark describes the picture, not the mood. Some of these stories are serious, so pick a title you already know. Read what visual stillness means in the Nap Index to see one editorial factor behind the score.',
    selectionLinks: [{ phrase: 'what visual stillness means in the Nap Index', to: '/criteria/' }],
    lead: [
      'Prisoners (2013), Nap Index 9/10. Catalog tags include Dark and Rain.',
      'Tinker Tailor Soldier Spy (2011), Nap Index 9/10. Catalog tags include Muted Colors and Slow.',
      'Arrival (2016), Nap Index 8/10. Catalog tags include Quiet and Fog.',
      'A Ghost Story (2017), Nap Index 8/10. Catalog tags include Stillness and Slow.',
    ],
    questionsFirst: true,
    movieIds: ['29', '18', '17', '07', '11', '12', '14'],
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
        answer: 'Catalog tags that match a dark or muted picture include Dark on Prisoners (Nap Index 9/10), Muted Colors and Slow on Tinker Tailor Soldier Spy (9/10), Night on Margin Call (8/10), and Fog on Arrival (8/10). A Ghost Story (8/10) has tags that include Stillness and Slow. Moon (8/10, tags include Isolation and Ambient) and Solaris (2002) (8/10, tags include Space and Dreamlike) are on this page as well. When a familiar story matters more than a dim image, see familiar comfort movies for sleep.',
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
    movieIds: ['39', '40', '38', '14', '10', '18', '20', '36', '11', '45'],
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
      'Harry Potter (Complete Film Series) (2001), Nap Index 9/10. Catalog tags include Magic and Comfort Rewatch.',
      'The Grand Budapest Hotel (2014), Nap Index 8/10. Catalog tags include Symmetry and Comforting.',
      'Paterson (2016), Nap Index 8/10. Catalog tags include Poetry and Routine.',
      'Her (2013), Nap Index 9/10. Catalog tags include Soft Colors and Melancholy.',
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
        question: 'What if I want something even calmer or less stimulating?',
        answer: 'For slower pacing and lower sensory load, browse our low stimulation movies for adults or relaxing movies.',
        links: [
          { phrase: 'low stimulation movies for adults', to: '/low-stimulation-movies/' },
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
      'A River Runs Through It (1992), Nap Index 9/10. Catalog tags include Water and Nature.',
      'Out of Africa (1985), Nap Index 9/10. Catalog tags include Nature and Lyrical.',
      'Dances with Wolves (1990), Nap Index 9/10. Catalog tags include Nature and Quiet.',
      'The Straight Story (1999), Nap Index 8/10. Catalog tags include Countryside and Slow.',
    ],
    movieIds: ['36', '35', '31', '32', '50', '40', '38', '39', '19', '26'],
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
        answer: 'Not necessarily. A relaxing movie is pleasant to watch while you are awake and easy to drift off to without feeling jarring. If you want minimal sensory input specifically, see our low stimulation movies for adults or quiet movies for bedtime.',
        links: [
          { phrase: 'low stimulation movies for adults', to: '/low-stimulation-movies/' },
          { phrase: 'quiet movies for bedtime', to: '/quiet-movies-for-bedtime/' },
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
