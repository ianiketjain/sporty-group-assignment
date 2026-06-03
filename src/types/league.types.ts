export interface League {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate?: string;
}

export interface SeasonBadge {
  strSeason: string;
  strBadge: string;
}

export interface AllLeaguesResponse {
  leagues: League[] | null;
}

export interface SeasonBadgesResponse {
  seasons: SeasonBadge[] | null;
}

export type BadgeCacheEntry = {
  badgeUrl: string | null;
  seasonLabel: string | null;
};

export type BadgeStatus = 'idle' | 'loading' | 'success' | 'error' | 'empty';
