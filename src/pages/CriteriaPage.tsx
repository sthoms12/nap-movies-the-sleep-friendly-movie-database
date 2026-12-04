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
  const criteria: Array<{
    title: string;
    icon: ReactNode;
    desc: string;
    case: string;
    tag: string;
    anchor?: { text: string; to: string };
  }> = [
    {
      title: "Familiar Rewatch",
      icon: <UserCheck className="w-5 h-5" />,
      desc: "Priority goes to films whose story, characters, and ending are already familiar to the viewer, making them easier to follow casually.",
      case: "Harry Potter Series",
      tag: "Familiarity"
    },
    {
      title: "Calm Audio Profiles",
      icon: <Volume2 className="w-5 h-5" />,
      desc: "Titles with fewer abrupt volume changes and longer stretches of consistent sound are easier quiet-night choices.",
      case: "Arrival",
      tag: "Steady-Sound"
    },
    {
      title: "Low Dialogue Density",
      icon: <BookOpen className="w-5 h-5" />,
      desc: "Movies with less rapid-fire exposition can be easier to follow when the viewer is not giving the screen full attention.",
      case: "WALL-E",
      tag: "Dialogue-Pace"
    },
    {
      title: "Rhythmic Pacing",
      icon: <LayoutPanelLeft className="w-5 h-5" />,
      desc: "Consistent scene lengths and measured transitions give a movie a predictable viewing rhythm.",
      case: "Moneyball",
      tag: "Steady-Pacing"
    },
    {
      title: "Atmospheric Mood",
      icon: <Wind className="w-5 h-5" />,
      desc: "Rain, snow, deep space, and nighttime settings can create a consistent atmosphere that suits quiet viewing.",
      case: "Blade Runner 2049",
      tag: "Atmosphere",
      anchor: { text: "nighttime settings", to: "/visually-dark-movies-to-fall-asleep-to/" }
    },
    {
      title: "Visual Stillness",
      icon: <Eye className="w-5 h-5" />,
      desc: "Static compositions, long takes, and restrained camera movement receive more weight than restless visual styles.",
      case: "Columbus",
      tag: "Visual-Stillness"
    },
    {
      title: "Known Intensity",
      icon: <ShieldCheck className="w-5 h-5" />,
      desc: "A familiar title makes its intense moments predictable. NapMovies favors personal comfort over a universal definition of low stress.",
      case: "The Shawshank Redemption",
      tag: "Personal-Comfort"
    },
    {
      title: "Taxonomic Comfort",
      icon: <Search className="w-5 h-5" />,
      desc: "Tags such as Quiet, Stillness, Routine, and Ambient help explain why a title appears in a particular guide.",
      case: "Wind River",
      tag: "Catalog-Tags"
    },
    {
      title: "Ambient Scoring",
      icon: <Zap className="w-5 h-5" />,
      desc: "Sustained instrumental or synthesizer-led scores can give a movie a consistent sonic identity, although individual scenes still vary.",
      case: "Tron: Legacy",
      tag: "Consistent-Score"
    },
    {
      title: "Extended Runtime",
      icon: <Clock className="w-5 h-5" />,
      desc: "Longer films can suit a quiet-night routine because the viewer is less likely to need another selection soon.",
      case: "Lord of the Rings",
      tag: "Long-Runtime"
    }
  ];

  return (
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          <header className="mb-12 space-y-6">
            <div className="inline-block bg-primary/10 border border-primary/20 px-3 py-1 text-[10px] font-black tracking-widest text-primary uppercase">
              Methodology_v1.0.1_REVISED
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white leading-tight">
              How the Nap Index works
            </h1>
            <p className="text-xl font-black uppercase tracking-[0.2em] text-primary">The ten-point framework</p>
            <div className="border-l-2 border-retro-accent/40 pl-6 py-4 space-y-3">
              <p className="max-w-2xl text-sm font-bold leading-relaxed text-retro-text md:text-base">
                The Nap Index is a subjective editorial score for quiet-night viewing, not a medical assessment or a measure of movie quality.
              </p>
              <p className="text-retro-text text-sm md:text-base leading-relaxed max-w-2xl font-bold">
              "A practical framework for choosing a familiar quiet-night rewatch."
              </p>
              <p className="text-muted-foreground text-xs leading-relaxed max-w-xl italic">
                The Nap Index is a subjective editorial score, not a measure of cinematic quality and not a medical assessment.
              </p>
            </div>
          </header>
          <section className="mb-16">
            <div className="bg-card/30 border border-border p-8 mb-12">
              <div className="flex items-center gap-3 text-primary mb-6">
                <Calculator className="w-6 h-6" />
                <h2 className="text-xl font-black uppercase tracking-[0.2em]">The Catalog Protocol</h2>
              </div>
              <p className="mt-6 text-sm leading-6 text-retro-text">
                Community votes and comfort picks inform the weekly review. Published scores change only after owner approval. NapMovies provides entertainment recommendations, not medical or sleep advice.
              </p>
              <p className="text-sm text-retro-text/70 leading-relaxed mb-6">
                Each movie is assigned a <span className="text-white font-bold">static nap score</span> and curated tags directly in the site data file. That keeps the archive easy to maintain while preserving a consistent ranked list.
              </p>
              <div className="bg-black/60 p-5 border border-white/5 font-mono text-[10px] flex flex-col md:flex-row gap-6 opacity-80">
                <div className="flex-1 space-y-1">
                  <div className="text-retro-accent uppercase font-black tracking-widest mb-2">// CURATION_SIGNALS</div>
                  <div>- Soft audio profile</div>
                  <div>- Low visual intensity</div>
                  <div>- Familiar or steady pacing</div>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="text-retro-accent uppercase font-black tracking-widest mb-2">// DATA_FIELDS</div>
                  <div>- napIndex: 1-10</div>
                  <div>- status: active | archived</div>
                  <div className="text-white mt-2 font-black italic">SOURCE = public/movies.json</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {criteria.map((item, i) => (
                <Card key={i} className="bg-card/20 border-border/50 rounded-none hover:border-retro-accent/40 transition-colors group">
                  <CardHeader className="p-5 pb-2">
                    <div className="flex justify-between items-start mb-2">
                      <div className="p-2 border border-border group-hover:bg-retro-accent/10 group-hover:text-retro-accent transition-colors">
                        {item.icon}
                      </div>
                      <Badge variant="outline" className="text-[8px] border-white/10 uppercase tracking-widest opacity-50 px-1.5 py-0 h-4">
                        {item.tag}
                      </Badge>
                    </div>
                    <CardTitle className="text-sm font-black uppercase tracking-widest text-white group-hover:text-retro-accent transition-colors">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0 space-y-4">
                    <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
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
                      <div className="text-[9px] font-black uppercase tracking-widest text-retro-accent/60 mb-1">Archetype_Study:</div>
                      <div className="text-[10px] text-white font-bold uppercase tracking-tight">{item.case}</div>
                    </div>
                  </CardContent>
                </Card>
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
            <div className="text-[9px] uppercase tracking-[0.3em] font-black">
              SECURE_ARCHIVE_NODE_04 // REVISION_1.0.1_FINAL
            </div>
            <div className="flex gap-8 text-[9px] uppercase font-bold tracking-widest">
              <span>EST. 2024</span>
              <span>IMMUTABLE_DATA_SET</span>
            </div>
          </footer>
        </div>
      </main>
  );
}
