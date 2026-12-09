export type MovieStatus = 'active' | 'archived';

export interface Movie {
  id: string;
  title: string;
  year: number;
  duration?: number;
  status: MovieStatus;
  napIndex: number;
  tags: string[];
  streaming?: string[];
  appleTvId?: string;
  community?: {
    communityScore: number;
    comfortPicks: number;
    voteCount: number;
  };
  consensus?: {
    mentions: number;
    vibes: string[];
    lastSynced: string;
  };
}
