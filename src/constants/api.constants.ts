export const API_BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3';

export const ALL_LEAGUES_ENDPOINT = `${API_BASE_URL}/all_leagues.php`;

export const ALL_SPORTS_FILTER = 'All sports';

export function seasonBadgesUrl(leagueId: string): string {
  return `${API_BASE_URL}/search_all_seasons.php?badge=1&id=${encodeURIComponent(leagueId)}`;
}
