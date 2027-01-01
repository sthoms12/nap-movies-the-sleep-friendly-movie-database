import { useMemo } from 'react';
import { ExternalLink, Moon } from 'lucide-react';
import { trackEssentialClick } from '@/lib/analytics';
import { getQuietNightEssentials } from '@/lib/watch-links';

export function QuietNightEssentials({ className = 'mt-16' }: { className?: string }) {
  const quietNightEssentials = useMemo(() => getQuietNightEssentials(), []);

  return (
    <section aria-labelledby="quiet-night-setup" className={`${className} border border-border bg-black/20 p-6`}>
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-retro-accent">
            <Moon className="h-3.5 w-3.5" /> Quiet-Night Setup
          </div>
          <h2 id="quiet-night-setup" className="text-lg font-black uppercase tracking-tight text-white">
            Low-glare essentials for bedtime viewing
          </h2>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-retro-text/70">
          Paid affiliate links · No extra cost to you
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quietNightEssentials.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() => trackEssentialClick(item.id)}
            className="group flex flex-col justify-between gap-3 border border-retro-muted/30 bg-retro-card p-4 transition-colors hover:border-retro-accent/60"
          >
            <div className="space-y-1.5">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{item.label}</div>
              <h3 className="text-sm font-black uppercase tracking-wide text-white group-hover:text-retro-accent">
                {item.title}
              </h3>
              <p className="text-xs leading-5 text-retro-text">{item.description}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-retro-accent">
              {item.ctaLabel} <ExternalLink className="h-3 w-3" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
