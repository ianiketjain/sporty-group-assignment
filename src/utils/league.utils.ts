import type { League, SeasonBadge } from '../types/league.types';
import { ALL_SPORTS_FILTER } from '../constants/api.constants';

export function pickFirstBadge(seasons: SeasonBadge[]): SeasonBadge | null {
  return seasons.find((season) => season && typeof season.strBadge === 'string' && season.strBadge.trim().length > 0) ?? null;
}

export function formatAlternateName(league: League): string {
  const alternate = league.strLeagueAlternate?.trim();
  return alternate && alternate.length > 0 ? alternate : '';
}

export function buildSportOptions(leagues: League[]): string[] {
  const sports = new Set(leagues.map((league) => league.strSport));
  return [ALL_SPORTS_FILTER, ...Array.from(sports).sort((a, b) => a.localeCompare(b))];
}

export function filterLeagues(
  leagues: League[],
  searchQuery: string,
  sportFilter: string,
): League[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return leagues.filter((league) => {
    const matchesSport = sportFilter === ALL_SPORTS_FILTER || league.strSport === sportFilter;
    const matchesSearch =
      normalizedQuery.length === 0 || league.strLeague.toLowerCase().includes(normalizedQuery);

    return matchesSport && matchesSearch;
  });
}

export function findLeagueById(leagues: League[], leagueId: string): League | undefined {
  return leagues.find((league) => league.idLeague === leagueId);
}
