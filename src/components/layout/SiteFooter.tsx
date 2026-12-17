import { Link } from 'react-router-dom';

const siteLinks = [
  { to: '/', label: 'Archive' },
  { to: '/movies-to-fall-asleep-to/', label: 'Nap movies' },
  { to: '/quiet-movies-for-bedtime/', label: 'Quiet movies' },
  { to: '/comfort-movies-for-sleep/', label: 'Comfort movies' },
  { to: '/criteria/', label: 'Methodology' },
];

let cachedBadgesHtml: string | null = null;

function getInitialBadgesHtml(): string {
  if (typeof document === 'undefined') return '';
  if (cachedBadgesHtml === null) {
    cachedBadgesHtml = document.getElementById('submitator-badges-slot')?.innerHTML ?? '';
  }
  return cachedBadgesHtml;
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const initialBadgesHtml = getInitialBadgesHtml();

  return (
    <footer className="mt-16 border-t border-border bg-card/30">
      <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
        <nav aria-label="Site" className="flex flex-wrap items-center justify-center">
          {siteLinks.map((link) => (
            <Link key={link.to} to={link.to} className="tap-target text-[11px] font-black uppercase tracking-[0.16em] text-retro-accent underline decoration-retro-accent/40 underline-offset-4 hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="px-3 pt-2 text-center text-xs leading-5 text-retro-text">
          Analytics: This site uses Dataflare, an analytics tool we self-host in our own Cloudflare account. It is cookieless — it sets no cookies and stores nothing on your device. It records pageviews, the referring site, and basic device and browser information, and anonymous interaction events so we can understand which content is useful. Analytics data is kept for 90 days and is never sold or shared.
        </p>
        <p suppressHydrationWarning className="px-3 pb-3 text-center text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-retro-text">
          Copyright {year} NapMovies archive. Owner-approved rankings. Not medical or sleep advice.
        </p>
        <p className="px-3 pb-3 text-center text-xs leading-5 text-retro-text">
          Affiliate disclosure: As an Amazon Associate I earn from qualifying purchases. Some watch and setup links on NapMovies are affiliate links that may earn a small commission at no extra cost to you.
        </p>
        <p className="px-3 pb-3 text-center text-xs leading-5 text-retro-text">
          A free, independent project provided as is.{' '}
          <a href="/privacy/" className="inline-flex min-h-[24px] items-center py-1 text-retro-accent underline underline-offset-4">Privacy</a>{' · '}
          <a href="/terms/" className="inline-flex min-h-[24px] items-center py-1 text-retro-accent underline underline-offset-4">Terms</a>
        </p>
        <div
          id="submitator-badges-slot"
          className="pt-2 pb-1 empty:hidden"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: initialBadgesHtml }}
        />
      </div>
    </footer>
  );
}
