import {
  Calculator, Eye, ShieldCheck, Zap,
  Clock, Volume2, UserCheck, Wind, LayoutPanelLeft,
  Search, BookOpen
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function CriteriaPage() {
  const factorGroups: Array<{
    factor: string;
    cards: Array<{
      title: string;
      icon: ReactNode;
      desc: string;
      case: string;
      tag: string;
      anchor?: { text: string; to: string };
    }>;
  }> = [
    {
      factor: 'Familiarity',
      cards: [
        {
          title: 'Familiar Rewatch',
          icon: <UserCheck className="w-5 h-5" />,
          desc: 'Priority goes to films whose story, characters, and ending are already familiar to the viewer, making them easier to follow casually.',
          case: 'Harry Potter Series',
          tag: 'Familiarity',
        },
      ],
    },
    {
      factor: 'Pacing',
      cards: [
        {
          title: 'Rhythmic Pacing',
          icon: <LayoutPanelLeft className="w-5 h-5" />,
          desc: 'Consistent scene lengths and measured transitions give a movie a predictable viewing rhythm.',
          case: 'Moneyball',
          tag: 'Steady-Pacing',
        },
        {
          title: 'Low Dialogue Density',
          icon: <BookOpen className="w-5 h-5" />,
          desc: 'Movies with less rapid-fire exposition can be easier to follow when the viewer is not giving the screen full attention.',
          case: 'WALL-E',
          tag: 'Dialogue-Pace',
        },
      ],
    },
    {
      factor: 'Sound',
      cards: [
        {
          title: 'Calm Audio Profiles',
          icon: <Volume2 className="w-5 h-5" />,
          desc: 'Titles with fewer abrupt volume changes and longer stretches of consistent sound are easier quiet-night choices.',
          case: 'Arrival',
          tag: 'Steady-Sound',
        },
        {
          title: 'Ambient Scoring',
          icon: <Zap className="w-5 h-5" />,
          desc: 'Sustained instrumental or synthesizer-led scores can give a movie a consistent sonic identity, although individual scenes still vary.',
          case: 'Tron: Legacy',
          tag: 'Consistent-Score',
        },
      ],
    },
    {
      factor: 'Visual stillness',
      cards: [
        {
          title: 'Visual Stillness',
          icon: <Eye className="w-5 h-5" />,
          desc: 'Static compositions, long takes, and restrained camera movement receive more weight than restless visual styles.',
          case: 'Columbus',
          tag: 'Visual-Stillness',
        },
      ],
    },
    {
      factor: 'Atmosphere',
      cards: [
        {
          title: 'Atmospheric Mood',
          icon: <Wind className="w-5 h-5" />,
          desc: 'Rain, snow, deep space, and nighttime settings can create a consistent atmosphere that suits quiet viewing.',
          case: 'Blade Runner 2049',
          tag: 'Atmosphere',
          anchor: { text: 'nighttime settings', to: '/visually-dark-movies-to-fall-asleep-to/' },
        },
      ],
    },
    {
      factor: 'Runtime',
      cards: [
        {
          title: 'Extended Runtime',
          icon: <Clock className="w-5 h-5" />,
          desc: 'Longer films can suit a quiet-night routine because the viewer is less likely to need another selection soon.',
          case: 'Lord of the Rings',
          tag: 'Long-Runtime',
        },
      ],
    },
    {
      factor: 'Rewatch comfort',
      cards: [
        {
          title: 'Known Intensity',
          icon: <ShieldCheck className="w-5 h-5" />,
          desc: 'A familiar title makes its intense moments predictable. NapMovies favors personal comfort over a universal definition of low stress.',
          case: 'The Shawshank Redemption',
          tag: 'Personal-Comfort',
        },
        {
          title: 'Taxonomic Comfort',
          icon: <Search className="w-5 h-5" />,
          desc: 'Tags such as Quiet, Stillness, Routine, and Ambient help explain why a title appears in a particular guide.',
          case: 'Wind River',
          tag: 'Catalog-Tags',
        },
      ],
    },
  ];

  return (
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          <header className="mb-12 space-y-6">
            <div className="inline-block bg-primary/10 border border-primary/20 px-3 py-1 text-[10px] font-black tracking-widest text-primary uppercase">
              Nap Index Methodology
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white leading-tight">
              How the Nap Index works
            </h1>
            <p className="text-xl font-black uppercase tracking-[0.2em] text-primary">Seven factors, one score</p>
            <div className="border-l-2 border-retro-accent/40 pl-6 py-4 space-y-3">
              <p className="max-w-2xl text-sm font-bold leading-relaxed text-retro-text md:text-base">
                The Nap Index is a subjective editorial score for quiet-night viewing, not a medical assessment or a measure of movie quality.
              </p>
              <p className="text-retro-text text-sm md:text-base leading-relaxed max-w-2xl font-bold">
                &ldquo;A practical framework for choosing a familiar quiet-night rewatch.&rdquo;
              </p>
              <p className="text-muted-foreground text-xs leading-relaxed max-w-xl italic">
                Every film in the active archive receives a single overall Nap Index score of 8 or higher, weighing familiarity, pacing, sound, visual stillness, atmosphere, runtime, and rewatch comfort together rather than scoring each factor one by one.
              </p>
            </div>
          </header>

          <section className="mb-16">
            <div className="bg-card/30 border border-border p-6 md:p-8 mb-10 space-y-6">
              <div className="flex items-center gap-3 text-primary">
                <Calculator className="w-6 h-6" />
                <h2 className="text-xl font-black uppercase tracking-[0.2em]">Editorial Guidance &amp; Score Tiers</h2>
              </div>
              <p className="text-sm leading-6 text-retro-text">
                The seven factors below are weighed together into a single overall editorial score rather than separate sub-scores. Community votes, comfort picks, and monthly candidate digests will help refine scores and inform editorial review, but published rankings change only after owner approval. NapMovies provides entertainment recommendations, not medical or sleep advice.
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="border border-retro-danger/30 bg-black/40 p-5 space-y-2">
                  <div className="text-xs font-black uppercase tracking-widest text-retro-danger">
                    What We Generally Avoid (Soft Guidance)
                  </div>
                  <p className="text-xs leading-5 text-retro-text/85">
                    We favor films with steady sound and few sudden scenes, though individual archive titles can still include brief intense moments:
                  </p>
                  <ul className="space-y-1.5 text-xs leading-5 text-retro-text">
                    <li>• Sudden jump scares or horror-style audio stingers</li>
                    <li>• Frequent jarring volume spikes (explosions, screaming)</li>
                    <li>• Strobing, rapid flashing, or high-glare visual sequences</li>
                    <li>• Unrelenting high-anxiety tension with no steady rhythm</li>
                  </ul>
                </div>

                <div className="border border-retro-accent/30 bg-black/40 p-5 space-y-2">
                  <div className="text-xs font-black uppercase tracking-widest text-retro-accent">
                    Score Tiers (Active Archive: 8–10)
                  </div>
                  <ul className="space-y-1.5 text-xs leading-5 text-retro-text">
                    <li><span className="font-black text-white">8/10 — Strong Comfort Pick:</span> Single overall editorial score for steady quiet-night rewatches (often shorter runtime or slightly higher dialogue/energy).</li>
                    <li><span className="font-black text-white">9/10 — Benchmark Nap Movie:</span> Single overall editorial score for standout comfort rewatches, typically with longer runtime, sustained atmosphere, steady pacing, and high rewatch familiarity.</li>
                    <li><span className="font-black text-white">10/10 — Reserved:</span> Reserved for a rare unanimous benchmark pick (currently unassigned).</li>
                  </ul>
                </div>
              </div>

              <div className="bg-black/60 p-5 border border-white/10 font-mono text-[11px] flex flex-col md:flex-row gap-6 text-retro-text/90">
                <div className="flex-1 space-y-1">
                  <div className="text-retro-accent uppercase font-black tracking-widest mb-2">Entry Requirements</div>
                  <div>- Active Nap Index: 8–10 (enforced in CI)</div>
                  <div>- Feature runtime recorded (60+ min)</div>
                  <div>- At least 1 distinctive mood tag</div>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="text-retro-accent uppercase font-black tracking-widest mb-2">Catalog Guardrails</div>
                  <div>- Focused archive: 50–100 titles max</div>
                  <div>- 1-in, 1-out swaps once at 100 titles</div>
                  <div className="text-white mt-2 font-black">Source: public/movies.json</div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-sm leading-6 text-retro-text">
                These seven factors are weighed together into one overall editorial score out of 10, not scored one by one:
              </p>
              {factorGroups.map((group, groupIndex) => (
                <div key={group.factor} className="space-y-3">
                  <h2 className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                    {`${groupIndex + 1}. ${group.factor}`}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {group.cards.map((item) => (
                      <Card key={item.title} className="bg-card/20 border-border/50 rounded-none hover:border-retro-accent/40 transition-colors group">
                        <CardHeader className="p-5 pb-2">
                          <div className="flex justify-between items-start mb-2">
                            <div className="p-2 border border-border group-hover:bg-retro-accent/10 group-hover:text-retro-accent transition-colors">
                              {item.icon}
                            </div>
                            <Badge variant="outline" className="text-[9px] border-white/15 uppercase tracking-widest opacity-70 px-1.5 py-0 h-4">
                              {item.tag}
                            </Badge>
                          </div>
                          <CardTitle className="text-sm font-black uppercase tracking-widest text-white group-hover:text-retro-accent transition-colors">
                            {item.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-5 pt-0 space-y-4">
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {item.anchor ? (
                              <>
                                {item.desc.split(item.anchor.text)[0]}
                                <Link to={item.anchor.to} className="text-retro-accent underline underline-offset-4 hover:text-white">{item.anchor.text}</Link>
                                {item.desc.split(item.anchor.text)[1]}
                              </>
                            ) : (
                              item.desc
                            )}
                          </p>
                          <div className="pt-2 border-t border-border/30">
                            <div className="text-[9px] font-black uppercase tracking-widest text-retro-accent/70 mb-1">Reference Example</div>
                            <div className="text-[11px] text-white font-bold uppercase tracking-tight">{item.case}</div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="criteria-guides" className="mb-12 border-t border-border pt-8">
            <h2 id="criteria-guides" className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-primary">
              Browse the viewing guides
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              <Link to="/movies-to-fall-asleep-to/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Movies to fall asleep to</Link>
              <Link to="/quiet-movies-for-bedtime/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Quiet bedtime movies</Link>
              <Link to="/comfort-movies-for-sleep/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Comfort movies for sleep</Link>
              <Link to="/cozy-movies/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Cozy movies</Link>
              <Link to="/relaxing-movies/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Relaxing movies</Link>
              <Link to="/visually-dark-movies-to-fall-asleep-to/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">Visually dark movies to fall asleep to</Link>
            </div>
          </section>

          <footer className="flex flex-col items-center justify-between gap-6 border-t border-border pt-12 text-retro-text md:flex-row">
            <div className="text-[10px] uppercase tracking-[0.25em] font-black">
              NapMovies Editorial Methodology
            </div>
            <div className="flex gap-8 text-[10px] uppercase font-bold tracking-widest">
              <span>Est. 2024</span>
              <span>Owner-Approved Archive</span>
            </div>
          </footer>
        </div>
      </main>
  );
}
