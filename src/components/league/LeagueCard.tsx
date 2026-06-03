import type { League } from '../../types/league.types';
import { formatAlternateName } from '../../utils/league.utils';

type LeagueCardProps = {
  league: League;
  isSelected: boolean;
  isLoadingBadge: boolean;
  onSelect: (leagueId: string) => void;
};

export function LeagueCard({ league, isSelected, isLoadingBadge, onSelect }: LeagueCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(league.idLeague)}
      aria-pressed={isSelected}
      className={`w-full rounded-lg border bg-white p-4 text-left shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
        isSelected
          ? 'border-emerald-500 ring-1 ring-emerald-500/30'
          : 'border-slate-200 hover:border-emerald-500/50'
      }`}
    >
      <h2 className="truncate text-base font-semibold text-slate-900" title={league.strLeague}>
        {league.strLeague}
      </h2>
      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex gap-2">
          <dt className="shrink-0 text-slate-500">Sport</dt>
          <dd className="min-w-0 truncate text-slate-800">{league.strSport}</dd>
        </div>
        {formatAlternateName(league) !== '' && (
          <div className="flex gap-2">
            <dt className="shrink-0 text-slate-500">Alternate</dt>
            <dd className="min-w-0 truncate text-slate-800" title={formatAlternateName(league)}>
              {formatAlternateName(league)}
            </dd>
          </div>
        )}
      </dl>
      {isSelected && isLoadingBadge && (
        <p className="mt-3 text-xs font-medium text-emerald-700" aria-live="polite">
          Loading badge…
        </p>
      )}
    </button>
  );
}
