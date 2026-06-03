import { fetchSeasonBadges } from '../api/badges.api';
import type { BadgeCacheEntry } from '../types/league.types';
import { pickFirstBadge } from '../utils/league.utils';

const cache = new Map<string, BadgeCacheEntry>();
const pending = new Map<string, Promise<BadgeCacheEntry>>();

async function loadBadge(leagueId: string): Promise<BadgeCacheEntry> {
  const seasons = await fetchSeasonBadges(leagueId);
  const firstBadge = pickFirstBadge(seasons);

  if (!firstBadge) {
    return { badgeUrl: null, seasonLabel: null };
  }

  return {
    badgeUrl: firstBadge.strBadge,
    seasonLabel: firstBadge.strSeason,
  };
}

export function getCachedBadge(leagueId: string): BadgeCacheEntry | undefined {
  return cache.get(leagueId);
}

export function getOrFetchBadge(leagueId: string): Promise<BadgeCacheEntry> {
  const cached = cache.get(leagueId);
  if (cached) {
    return Promise.resolve(cached);
  }

  const inFlight = pending.get(leagueId);
  if (inFlight) {
    return inFlight;
  }

  const request = loadBadge(leagueId)
    .then((entry) => {
      cache.set(leagueId, entry);
      return entry;
    })
    .finally(() => {
      pending.delete(leagueId);
    });

  pending.set(leagueId, request);
  return request;
}

export function clearBadgeCache(): void {
  cache.clear();
  pending.clear();
}
