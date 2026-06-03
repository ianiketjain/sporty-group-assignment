import { seasonBadgesUrl } from '../constants/api.constants';
import type { SeasonBadge, SeasonBadgesResponse } from '../types/league.types';
import { fetchJson } from '../utils/http.utils';

export async function fetchSeasonBadges(leagueId: string): Promise<SeasonBadge[]> {
  const data = await fetchJson<SeasonBadgesResponse>(seasonBadgesUrl(leagueId));
  return data.seasons ?? [];
}
