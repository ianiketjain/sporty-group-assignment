import { useCallback } from 'react';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorBanner } from '../components/common/ErrorBanner';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SearchInput } from '../components/common/SearchInput';
import { SportSelect } from '../components/common/SportSelect';
import { LeagueBadge } from '../components/league/LeagueBadge';
import { LeagueGrid } from '../components/league/LeagueGrid';
import { useLeagueBadge } from '../hooks/useLeagueBadge';
import { useLeagueFilters } from '../hooks/useLeagueFilters';
import { useLeagues } from '../hooks/useLeagues';
import { findLeagueById } from '../utils/league.utils';

const SEARCH_INPUT_ID = 'league-search';
const SPORT_SELECT_ID = 'sport-filter';

export function LeaguesPage() {
  const { leagues, isLoading, error, refetch } = useLeagues();
  const { selectedLeagueId, badgeUrl, seasonLabel, badgeStatus, selectLeague } = useLeagueBadge();
  const {
    searchQuery,
    sportFilter,
    setSearchQuery,
    setSportFilter,
    sportOptions,
    filteredLeagues,
  } = useLeagueFilters(leagues);

  const selectedLeague = selectedLeagueId ? findLeagueById(leagues, selectedLeagueId) : undefined;

  const handleBadgeRetry = useCallback(() => {
    if (selectedLeagueId) {
      selectLeague(selectedLeagueId);
    }
  }, [selectedLeagueId, selectLeague]);

  const showFilters = !isLoading && !error && leagues.length > 0;
  const hasNoMatches = showFilters && filteredLeagues.length === 0;

  return (
    <div className="min-h-screen bg-red-50">
      <header className="bg-[#be0000] px-4 py-6 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Sports Leagues</h1>
          <p className="mt-1 text-sm text-slate-300">
            Browse leagues, filter by sport, and view season badges.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {showFilters && (
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
            <SearchInput id={SEARCH_INPUT_ID} value={searchQuery} onChange={setSearchQuery} />
            <SportSelect
              id={SPORT_SELECT_ID}
              value={sportFilter}
              options={sportOptions}
              onChange={setSportFilter}
            />
          </div>
        )}

        {isLoading && <LoadingSpinner label="Loading leagues" />}
        
        {!isLoading && error && <ErrorBanner message={error} onRetry={refetch} />}

        {!isLoading && !error && leagues.length === 0 && (
          <EmptyState
            title="No leagues found"
            message="The API returned no leagues."
          />
        )}

        {hasNoMatches && (
          <EmptyState
            title="No matching leagues found"
            message="Adjust your search or sport filter to see more results."
          />
        )}

        {showFilters && filteredLeagues.length > 0 && (
          <div className="lg:flex lg:items-start lg:gap-6">
            <div className="min-w-0 flex-1">
              <p className="mb-4 text-sm text-slate-600" aria-live="polite">
                Showing {filteredLeagues.length} of {leagues.length} leagues
              </p>
              <LeagueGrid
                leagues={filteredLeagues}
                selectedLeagueId={selectedLeagueId}
                isBadgeLoading={badgeStatus === 'loading'}
                onSelectLeague={selectLeague}
              />
            </div>
            {selectedLeague && (
              <aside className="lg:sticky lg:top-6 lg:w-80 lg:shrink-0">
                <LeagueBadge
                  key={selectedLeague.idLeague}
                  leagueName={selectedLeague.strLeague}
                  badgeUrl={badgeUrl}
                  seasonLabel={seasonLabel}
                  badgeStatus={badgeStatus}
                  onRetry={handleBadgeRetry}
                />
              </aside>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
