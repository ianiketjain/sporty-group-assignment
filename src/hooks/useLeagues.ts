import { useCallback, useEffect, useState } from 'react';
import { fetchAllLeagues } from '../api/leagues.api';
import type { League } from '../types/league.types';

type UseLeaguesResult = {
  leagues: League[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
};

export function useLeagues(): UseLeaguesResult {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const refetch = useCallback(() => {
    setReloadToken((token) => token + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadLeagues() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchAllLeagues();
        if (!cancelled) {
          setLeagues(data);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : 'Unable to load leagues. Please try again.';
          setError(message);
          setLeagues([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadLeagues();

    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  return { leagues, isLoading, error, refetch };
}
