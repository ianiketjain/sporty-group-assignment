import { useMemo, useState } from 'react';
import { ALL_SPORTS_FILTER } from '../constants/api.constants';
import type { League } from '../types/league.types';
import { buildSportOptions, filterLeagues } from '../utils/league.utils';

type UseLeagueFiltersResult = {
  searchQuery: string;
  sportFilter: string;
  setSearchQuery: (value: string) => void;
  setSportFilter: (value: string) => void;
  sportOptions: string[];
  filteredLeagues: League[];
};

export function useLeagueFilters(leagues: League[]): UseLeagueFiltersResult {
  const [searchQuery, setSearchQuery] = useState('');
  const [sportFilter, setSportFilter] = useState(ALL_SPORTS_FILTER);

  const sportOptions = useMemo(() => buildSportOptions(leagues), [leagues]);

  const filteredLeagues = useMemo(
    () => filterLeagues(leagues, searchQuery, sportFilter),
    [leagues, searchQuery, sportFilter],
  );

  return {
    searchQuery,
    sportFilter,
    setSearchQuery,
    setSportFilter,
    sportOptions,
    filteredLeagues,
  };
}
