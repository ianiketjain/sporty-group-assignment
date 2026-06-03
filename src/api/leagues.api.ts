import { ALL_LEAGUES_ENDPOINT } from '../constants/api.constants';
import type { AllLeaguesResponse, League } from '../types/league.types';
import { fetchJson } from '../utils/http.utils';

export async function fetchAllLeagues(): Promise<League[]> {
  const data = await fetchJson<AllLeaguesResponse>(ALL_LEAGUES_ENDPOINT);
  return data.leagues ?? [];
}
