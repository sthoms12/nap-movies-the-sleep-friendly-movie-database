export type WatchLinkProvider = 'prime' | 'apple_tv' | 'bluray' | 'prime_trial';

interface GlassWindow {
  glass?: {
    capture: (event: string, properties?: Record<string, string>) => void;
  };
}

/**
 * Cookieless Dataflare analytics helper (restored from PR #17's `window.glass.capture` pattern).
 * No cookies and no personal data are collected; calls are best-effort.
 */
export function captureAnalyticsEvent(
  event: string,
  properties?: Record<string, string>,
): void {
  if (typeof window === 'undefined') return;
  try {
    const glass = (window as unknown as GlassWindow).glass;
    if (!glass?.capture) return;
    if (properties) {
      glass.capture(event, properties);
    } else {
      glass.capture(event);
    }
  } catch {
    /* analytics is best-effort */
  }
}

export function trackMovieViewed(movieId?: string): void {
  captureAnalyticsEvent('movie_viewed', movieId ? { movie_id: movieId } : undefined);
}

export function trackWatchLinkClick(movieId: string, provider: WatchLinkProvider): void {
  captureAnalyticsEvent('watch_link_clicked', {
    movie_id: movieId,
    provider,
  });
}

export function trackEssentialClick(itemId: string): void {
  captureAnalyticsEvent('essential_link_clicked', {
    item_id: itemId,
  });
}
