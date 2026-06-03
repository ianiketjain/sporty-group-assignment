import { useCallback, useRef, useState } from 'react';
import { getCachedBadge, getOrFetchBadge } from '../services/badgeCache.service';
import type { BadgeStatus } from '../types/league.types';

type UseLeagueBadgeResult = {
  selectedLeagueId: string | null;
  badgeUrl: string | null;
  seasonLabel: string | null;
  badgeStatus: BadgeStatus;
  selectLeague: (leagueId: string) => void;
  clearSelection: () => void;
};

export function useLeagueBadge(): UseLeagueBadgeResult {
  const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);
  const [badgeUrl, setBadgeUrl] = useState<string | null>(null);
  const [seasonLabel, setSeasonLabel] = useState<string | null>(null);
  const [badgeStatus, setBadgeStatus] = useState<BadgeStatus>('idle');
  const activeLeagueIdRef = useRef<string | null>(null);

  const clearSelection = useCallback(() => {
    activeLeagueIdRef.current = null;
    setSelectedLeagueId(null);
    setBadgeUrl(null);
    setSeasonLabel(null);
    setBadgeStatus('idle');
  }, []);

  const selectLeague = useCallback((leagueId: string) => {
    activeLeagueIdRef.current = leagueId;
    setSelectedLeagueId(leagueId);

    const cached = getCachedBadge(leagueId);
    if (cached) {
      if (cached.badgeUrl) {
        setBadgeUrl(cached.badgeUrl);
        setSeasonLabel(cached.seasonLabel);
        setBadgeStatus('success');
      } else {
        setBadgeUrl(null);
        setSeasonLabel(null);
        setBadgeStatus('empty');
      }
      return;
    }

    setBadgeStatus('loading');
    setBadgeUrl(null);
    setSeasonLabel(null);

    void getOrFetchBadge(leagueId)
      .then((entry) => {
        if (activeLeagueIdRef.current !== leagueId) {
          return;
        }

        if (entry.badgeUrl) {
          setBadgeUrl(entry.badgeUrl);
          setSeasonLabel(entry.seasonLabel);
          setBadgeStatus('success');
        } else {
          setBadgeUrl(null);
          setSeasonLabel(null);
          setBadgeStatus('empty');
        }
      })
      .catch(() => {
        if (activeLeagueIdRef.current !== leagueId) {
          return;
        }

        setBadgeUrl(null);
        setSeasonLabel(null);
        setBadgeStatus('error');
      });
  }, []);

  return {
    selectedLeagueId,
    badgeUrl,
    seasonLabel,
    badgeStatus,
    selectLeague,
    clearSelection,
  };
}
