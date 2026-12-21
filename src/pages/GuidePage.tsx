import { useMemo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronRight, Moon, ShieldCheck } from 'lucide-react';
import { MovieCard } from '@/components/MovieCard';
import { QuietNightEssentials } from '@/components/QuietNightEssentials';
import { guides, type GuideDefinition, type GuideLink } from '@/content/guides';
import { readBundledMovies } from '@/lib/movie-data';
import { movieDistinctiveTags, moviePath } from '@/lib/movie-slug';
import type { Movie } from '@shared/types';

function LinkedText({ text, links }: { text: string; links?: GuideLink[] }) {
  if (!links?.length) return text;
  const nodes: ReactNode[] = [];
  let remaining = text;
  links.forEach((link, index) => {
    const at = remaining.indexOf(link.phrase);
    if (at < 0) return;
    if (at > 0) nodes.push(remaining.slice(0, at));
    nodes.push(
      <Link key={`${link.to}-${index}`} to={link.to} className="text-retro-accent underline underline-offset-4 hover:text-white">
        {link.phrase}
      </Link>,
    );
    remaining = remaining.slice(at + link.phrase.length);
  });
  if (remaining) nodes.push(remaining);
  return nodes;
}

function GuideQuestions({ guide }: { guide: GuideDefinition }) {
  return (
    <section aria-labelledby="questions" className="mb-16">
      <h2 id="questions" className="mb-6 text-2xl font-black uppercase tracking-tight text-white">Common questions</h2>
      <div className="divide-y divide-border border-y border-border">
        {guide.faq.map((item) => (
          <div key={item.question} className="py-6">
            <h3 className="mb-2 text-sm font-black text-white">{item.question}</h3>
            <p className="text-sm leading-6 text-retro-text">
              <LinkedText text={item.answer} links={item.links} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GuidePage({ guide }: { guide: GuideDefinition }) {
  const movies = useMemo(() => readBundledMovies(), []);
  const selectedMovies = useMemo(() => {
    const byId = new Map(movies.map((movie) => [movie.id, movie]));
    return guide.movieIds.map((id) => byId.get(id)).filter((movie): movie is Movie => Boolean(movie));
  }, [guide.movieIds, movies]);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center text-[11px] font-black uppercase tracking-[0.16em] text-retro-text">
        <Link to="/" className="tap-target text-retro-accent underline underline-offset-4 hover:text-white">Archive</Link>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <span className="px-3">{guide.title}</span>
      </nav>
      <header className="mb-14 space-y-6">
        <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/10 px-3 py-3 text-[10px] font-black uppercase tracking-widest text-primary">
          <Moon className="h-3.5 w-3.5" /> {guide.eyebrow}
        </div>
        <h1 className="max-w-4xl text-4xl font-black uppercase leading-tight tracking-tight text-white md:text-5xl">{guide.title}</h1>
        <p className="max-w-3xl border-l-2 border-retro-accent/50 pl-5 text-base font-bold leading-relaxed text-retro-text md:text-lg">{guide.answer}</p>
        <p className="max-w-3xl text-sm leading-7 text-retro-text">{guide.introduction}</p>
        {guide.lead?.length ? (
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm leading-7 text-retro-text">
            {guide.lead.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </header>
      {guide.questionsFirst && guide.quickAnswer ? (
        <p className="mb-12 border-l-2 border-primary/50 bg-primary/5 px-5 py-4 text-sm leading-7 text-retro-text">
          <strong className="text-white">Quick answer:</strong> {guide.quickAnswer}
        </p>
      ) : null}
      {guide.questionsFirst ? <GuideQuestions guide={guide} /> : null}
      <aside className="mb-14 border border-retro-accent/20 bg-retro-accent/5 p-5">
        <div className="mb-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-retro-accent"><ShieldCheck className="h-4 w-4" /> Selection note</div>
        <p className="text-sm leading-6 text-retro-text">
          <LinkedText text={guide.selectionNote} links={guide.selectionLinks} />
        </p>
      </aside>
      <section aria-labelledby="ranked-picks" className="mb-16 space-y-8">
        <h2 id="ranked-picks" className="flex items-center gap-3 border-b border-border pb-4 text-xs font-black uppercase tracking-[0.3em] text-primary">
          <BookOpen className="h-4 w-4" /> Official catalog picks
        </h2>
        {!guide.questionsFirst && guide.quickAnswer ? (
          <p className="border-l-2 border-primary/50 bg-primary/5 px-5 py-4 text-sm leading-7 text-retro-text">
            <strong className="text-white">Quick answer:</strong> {guide.quickAnswer}
          </p>
        ) : null}
        {selectedMovies.length === 0 ? (
          <div className="border border-border bg-black/20 p-6">
            <h3 className="text-lg font-black uppercase tracking-tight text-white">These picks aren’t in this copy</h3>
            <p className="mt-3 text-sm leading-6 text-retro-text">The guide is still here. The ranked archive will show these titles when the catalog file is available.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto border border-border">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm text-retro-text">
                <caption className="sr-only">Quick comparison of {guide.title} picks by runtime, sleep vibe, and Nap Index</caption>
                <thead className="text-xs uppercase tracking-widest text-white">
                  <tr>
                    <th scope="col" className="px-3 py-3">Rank</th>
                    <th scope="col" className="px-3 py-3">Movie</th>
                    <th scope="col" className="px-3 py-3">Year</th>
                    <th scope="col" className="px-3 py-3">Runtime</th>
                    <th scope="col" className="px-3 py-3">Sleep vibe</th>
                    <th scope="col" className="px-3 py-3">Nap Index</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedMovies.map((movie, index) => (
                    <tr key={movie.id} className="border-t border-border">
                      <td className="px-3 py-3 tabular-nums">{index + 1}</td>
                      <td className="px-3 py-3">
                        <Link to={moviePath(movie)} className="font-bold text-white underline decoration-retro-accent/40 underline-offset-4 hover:text-retro-accent">
                          {movie.title}
                        </Link>
                      </td>
                      <td className="px-3 py-3 tabular-nums">{movie.year}</td>
                      <td className="px-3 py-3 tabular-nums">{movie.duration ? `${movie.duration} min` : '-'}</td>
                      <td className="px-3 py-3">{movieDistinctiveTags(movie).join(', ')}</td>
                      <td className="px-3 py-3 font-bold tabular-nums text-retro-accent">{movie.napIndex}/10</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {selectedMovies.map((movie, index) => <MovieCard key={movie.id} movie={movie} rank={index + 1} linkToDetail />)}
          </>
        )}
      </section>
      {guide.hideEssentials ? null : <QuietNightEssentials className="mb-16" />}
      {guide.questionsFirst ? null : <GuideQuestions guide={guide} />}
      <section className="grid gap-4 border-t border-border pt-6 md:grid-cols-2">
        <Link to="/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">View the full ranked archive</Link>
        <Link to="/criteria/" className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">How the Nap Index works</Link>
      </section>
      <section aria-label="More viewing guides" className="mt-4 grid gap-4 md:grid-cols-2">
        {guides.filter((other) => other.slug !== guide.slug).map((other) => (
          <Link key={other.slug} to={`/${other.slug}/`} className="tap-target justify-start border border-border bg-black/20 text-xs font-black uppercase tracking-widest text-retro-text hover:border-retro-accent/40 hover:text-retro-accent">{other.title}</Link>
        ))}
      </section>
      <p className="mt-10 text-sm leading-6 text-retro-text">NapMovies provides subjective entertainment recommendations for quiet-night viewing. It is not medical or sleep advice.</p>
    </main>
  );
}
