# Sports Leagues SPA

A React + TypeScript + Tailwind single-page app that lists sports leagues from [TheSportsDB](https://www.thesportsdb.com/free_sports_api), supports search and sport filtering, and loads season badges on league selection with in-memory caching.

## Prerequisites

- Node.js 18 or newer
- npm 9+

## Setup

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default: `http://localhost:5173`).

### Other scripts

```bash
npm run build    # production build
npm run preview  # preview production build
npm run lint     # ESLint
npm run format   # Prettier
```

## Architecture

```
src/
├── api/              # Thin HTTP wrappers (leagues, badges)
├── components/
│   ├── common/       # Shared UI (spinner, errors, filters)
│   └── league/       # League-specific UI (card, grid, badge)
├── hooks/            # Data and interaction logic
├── pages/            # Route-level composition
├── services/         # Badge cache (Map + in-flight dedupe)
├── types/            # Shared TypeScript interfaces
├── utils/            # Pure helpers (filter, HTTP, badge pick)
└── constants/        # API URLs and filter sentinels
```

**Data flow**

1. `useLeagues` loads all leagues once on mount.
2. `useLeagueFilters` derives sport options and filtered list via `useMemo`.
3. Clicking a league card calls `useLeagueBadge` → `badgeCache.getOrFetchBadge(id)`.
4. Cache returns immediately on repeat selection; otherwise one network call per league ID.

No Redux or global store = local state and hooks keep the surface area small.

## Design decisions

- **Button cards** instead of div + click handlers for keyboard and screen-reader support.
- **Detail strip** below the grid for the badge (no modal) so layout stays readable at 375px.
- **Native `<select>`** for sport filter — accessible by default, no extra dependency.
- **camelCase** for functions/variables; PascalCase for components, hooks, and types.
- **Filter logic in utils** (`filterLeagues`, `buildSportOptions`) to keep hooks thin and testable.

## Performance decisions

- `useMemo` for `filteredLeagues` and `sportOptions` so filtering does not rerun on unrelated renders.
- `useCallback` for `refetch`, `selectLeague`, and badge retry handlers passed to children.
- Badge **result cache** (`Map<leagueId, entry>`) plus **pending map** so duplicate in-flight requests for the same ID share one promise.
- No `React.memo` on cards initially — list size is manageable client-side; add only if profiling shows need.

## Caching strategy

| Map | Purpose |
|-----|---------|
| `cache` | Stores resolved `BadgeCacheEntry` per `idLeague` |
| `pending` | Stores in-flight `Promise` per `idLeague` |

On `getOrFetchBadge(id)`:

1. Return cached entry if present (skip API).
2. Return existing promise if a request is already in flight.
3. Otherwise fetch, store in `cache`, clear `pending`.

First available season with a non-empty `strBadge` is used (`pickFirstBadge` in `league.utils.ts`).

## API references

- All leagues: `https://www.thesportsdb.com/api/v1/json/3/all_leagues.php`
- Season badges: `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id={id}`
