import type { League } from '../../types/league.types';
import { LeagueCard } from './LeagueCard';

type LeagueGridProps = {
  leagues: League[];
  selectedLeagueId: string | null;
  isBadgeLoading: boolean;
  onSelectLeague: (leagueId: string) => void;
};

export function LeagueGrid({
  leagues,
  selectedLeagueId,
  isBadgeLoading,
  onSelectLeague,
}: LeagueGridProps) {
  return (
    <ul
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-label="Sports leagues"
    >
      {leagues?.map((league) => (
        <li key={league.idLeague} className="min-w-0">
          <LeagueCard
            league={league}
            isSelected={selectedLeagueId === league.idLeague}
            isLoadingBadge={selectedLeagueId === league.idLeague && isBadgeLoading}
            onSelect={onSelectLeague}
          />
        </li>
      ))}
    </ul>
  );
}
