export const CONSENSUS_MENTION_CAP = 60;
const LEGACY_CAP_CUTOFF = '2026-12-09';

/**
 * Formats consensus mention counts so capped Brave Search results display as a
 * truthful band ("10+" for legacy 10-result syncs, "60+" for paginated 3x20 syncs)
 * rather than an exact count.
 */
export function formatConsensusMentions(mentions: number, lastSynced?: string): string {
  if (mentions >= CONSENSUS_MENTION_CAP) {
    return `${CONSENSUS_MENTION_CAP}+`;
  }
  if (mentions === 10 && (!lastSynced || lastSynced <= LEGACY_CAP_CUTOFF)) {
    return '10+';
  }
  return String(mentions);
}
