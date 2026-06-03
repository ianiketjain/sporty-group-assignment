import { useState } from 'react';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { EmptyState } from '../common/EmptyState';
import { ErrorBanner } from '../common/ErrorBanner';
import type { BadgeStatus } from '../../types/league.types';

type LeagueBadgeProps = {
  leagueName: string;
  badgeUrl: string | null;
  seasonLabel: string | null;
  badgeStatus: BadgeStatus;
  onRetry: () => void;
};

export function LeagueBadge({
  leagueName,
  badgeUrl,
  seasonLabel,
  badgeStatus,
  onRetry,
}: LeagueBadgeProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (badgeStatus === 'idle') {
    return null;
  }

  return (
    <section
      className="mt-6 lg:mt-0 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
      aria-label={`Season badge for ${leagueName}`}
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Season badge {'-->'} {leagueName}
      </h2>

      {badgeStatus === 'loading' && <LoadingSpinner label="Loading season badge" size="sm" />}

      {badgeStatus === 'error' && (
        <div className="mt-3">
          <ErrorBanner
            message="Could not load the season badge for this league."
            onRetry={onRetry}
          />
        </div>
      )}

      {badgeStatus === 'empty' && (
        <div className="mt-3">
          <EmptyState
            title="No badge available"
            message="This league does not have a season badge in the API response."
          />
        </div>
      )}

      {badgeStatus === 'success' && badgeUrl && !imageFailed && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <img
            src={badgeUrl}
            alt={`${leagueName} season badge`}
            className="h-28 w-28 object-contain sm:h-32 sm:w-32"
            onError={() => setImageFailed(true)}
          />
          {seasonLabel && <p className="text-xs text-slate-600">Season: {seasonLabel}</p>}
        </div>
      )}

      {badgeStatus === 'success' && (imageFailed || !badgeUrl) && (
        <div className="mt-3">
          <EmptyState
            title="Badge image unavailable"
            message="The badge URL could not be displayed."
          />
        </div>
      )}
    </section>
  );
}
