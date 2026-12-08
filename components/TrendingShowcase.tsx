'use client';

import {
  ArrowDownWideNarrow,
  Bookmark,
  Check,
  Film,
  Globe,
  Star,
} from 'lucide-react';
import {motion} from 'motion/react';
import Image from 'next/image';
import {useMemo, useState, useSyncExternalStore} from 'react';
import TitleAvailabilityModal from '@/components/TitleAvailabilityModal';
import {SITE_CONFIG, openMainWebsite} from '@/lib/site-config';
import type {TmdbTitle} from '@/lib/tmdb';
import {
  addTitleToWatchlist,
  getWatchlistServerSnapshot,
  getWatchlistSnapshot,
  subscribeWatchlist,
  writeWatchlistEntries,
} from '@/lib/watchlist-store';

type ShowcaseTab = 'trending' | 'releases2026' | 'popularTv' | 'topRated';
type SortOption = 'rank' | 'rating' | 'newest';

interface TrendingShowcaseProps {
  trendingMovies: TmdbTitle[];
  releases2026: TmdbTitle[];
  popularTv: TmdbTitle[];
  topRatedMovies?: TmdbTitle[];
}

const TAB_CONFIG: {id: ShowcaseTab; label: string; spotlightKicker: string}[] = [
  {
    id: 'trending',
    label: 'Trending',
    spotlightKicker: '01. Top Trending This Week',
  },
  {
    id: 'releases2026',
    label: '2026 Releases',
    spotlightKicker: '01. Featured 2026 Release',
  },
  {
    id: 'popularTv',
    label: 'Popular TV',
    spotlightKicker: '01. Top TV Series Now',
  },
  {
    id: 'topRated',
    label: 'Top Rated',
    spotlightKicker: '01. Highest Rated Cinema',
  },
];

export default function TrendingShowcase({
  trendingMovies,
  releases2026,
  popularTv,
  topRatedMovies = [],
}: TrendingShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('trending');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('rank');
  const [selectedTitle, setSelectedTitle] = useState<TmdbTitle | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const rawWatchlistJson = useSyncExternalStore(
    subscribeWatchlist,
    getWatchlistSnapshot,
    getWatchlistServerSnapshot
  );

  const watchlistEntries = useMemo(() => {
    try {
      const parsed = JSON.parse(rawWatchlistJson);
      if (Array.isArray(parsed)) return parsed as {id: string; title: string}[];
    } catch {
      // Ignore parse errors
    }
    return [];
  }, [rawWatchlistJson]);

  const savedTitleSet = useMemo(() => {
    return new Set(
      watchlistEntries.map((entry) => entry.title.trim().toLowerCase())
    );
  }, [watchlistEntries]);

  const baseItems = useMemo(() => {
    if (activeTab === 'releases2026') return releases2026;
    if (activeTab === 'popularTv') return popularTv;
    if (activeTab === 'topRated') return topRatedMovies;
    return trendingMovies;
  }, [activeTab, trendingMovies, releases2026, popularTv, topRatedMovies]);

  const availableGenres = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of baseItems) {
      for (const g of item.genres) {
        counts.set(g, (counts.get(g) ?? 0) + 1);
      }
    }
    return ['All', ...Array.from(counts.keys()).slice(0, 7)];
  }, [baseItems]);

  const filteredItems = useMemo(() => {
    const byGenre =
      selectedGenre === 'All'
        ? baseItems
        : baseItems.filter((item) => item.genres.includes(selectedGenre));

    if (sortBy === 'rating') {
      return [...byGenre].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'newest') {
      return [...byGenre].sort((a, b) =>
        b.releaseDate.localeCompare(a.releaseDate)
      );
    }
    return byGenre;
  }, [baseItems, selectedGenre, sortBy]);

  const hasAnyCatalogData =
    trendingMovies.length > 0 ||
    releases2026.length > 0 ||
    popularTv.length > 0 ||
    topRatedMovies.length > 0;

  function isItemSaved(item: TmdbTitle): boolean {
    return savedTitleSet.has(`${item.title} (${item.year})`.toLowerCase());
  }

  function handleToggleWatchlist(item: TmdbTitle) {
    const label = `${item.title} (${item.year})`;
    const normalized = label.toLowerCase();
    if (savedTitleSet.has(normalized)) {
      const next = watchlistEntries.filter(
        (entry) => entry.title.trim().toLowerCase() !== normalized
      );
      writeWatchlistEntries(next as never[]);
      return;
    }
    const format = item.mediaType === 'tv' ? 'TV Series' : 'Movie';
    addTitleToWatchlist(label, format, 'Watch soon');
  }

  function handleTabChange(nextTab: ShowcaseTab) {
    setActiveTab(nextTab);
    setSelectedGenre('All');
  }

  function markImageBroken(key: string) {
    setBrokenImages((prev) => ({...prev, [key]: true}));
  }

  const activeTabMeta =
    TAB_CONFIG.find((t) => t.id === activeTab) ?? TAB_CONFIG[0];
  const spotlightItem = filteredItems[0] ?? null;
  const gridItems = filteredItems.slice(1);

  return (
    <section
      id="catalog"
      aria-labelledby="trending-showcase-heading"
      className="border-b border-white/10 bg-[#0A0C10]"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div>
            <h2
              id="trending-showcase-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC] text-balance"
            >
              Live Trending, 2026 Releases &amp; Top Rated Cinema
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-300">
              Preview trending movies, fresh 2026 releases, popular TV series,
              and regional streaming availability before exploring{' '}
              {SITE_CONFIG.brandName}.
            </p>
          </div>

          {hasAnyCatalogData && (
            <div
              role="tablist"
              aria-label="Discovery catalog tabs"
              className="grid w-full grid-cols-2 sm:inline-flex sm:w-auto rounded-lg border border-white/10 bg-[#131720] p-1 gap-1 sm:gap-0"
            >
              {TAB_CONFIG.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(tab.id)}
                    className={`min-h-[40px] sm:min-h-0 rounded-md px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#E50914] text-[#F8FAFC]'
                        : 'text-slate-300 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {!hasAnyCatalogData ? (
          <div className="mt-7 rounded-xl border border-white/10 bg-[#131720] p-6 sm:p-8">
            <div className="max-w-2xl">
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                Live TMDB Catalog Ready for Activation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Real-time trending movies, 2026 theatrical releases, cast
                credits, and regional streaming providers load automatically once
                the <code className="font-mono text-xs text-[#F8FAFC]">TMDB_API_KEY</code>{' '}
                environment variable is configured on your server.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href="#watchlist"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:bg-[#f6121d] transition-colors whitespace-nowrap"
                >
                  Open Watchlist Planner
                </a>
                <button
                  type="button"
                  onClick={openMainWebsite}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/12 bg-[#0A0C10] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-white/25 hover:text-[#F8FAFC] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Visit {SITE_CONFIG.brandName}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Interactive Genre Filter + Sort Bar */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/10 pb-4">
              {availableGenres.length > 1 ? (
                <div
                  role="group"
                  aria-label="Filter by genre"
                  className="flex flex-nowrap overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap sm:overflow-visible items-center gap-1.5"
                >
                  {availableGenres.map((genre) => {
                    const isSelected = selectedGenre === genre;
                    return (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => setSelectedGenre(genre)}
                        className={`min-h-[38px] sm:min-h-[34px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'border-[#E50914] bg-[#E50914]/15 text-[#F8FAFC]'
                            : 'border-white/10 bg-[#131720] text-slate-300 hover:border-white/25 hover:text-[#F8FAFC]'
                        }`}
                      >
                        {genre === 'All' ? 'All Genres' : genre}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div />
              )}

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="text-xs text-slate-400 tabular-nums whitespace-nowrap">
                  {filteredItems.length}{' '}
                  {filteredItems.length === 1 ? 'title' : 'titles'}
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <ArrowDownWideNarrow
                    className="h-3.5 w-3.5 text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort titles"
                    className="h-9 rounded-md border border-white/12 bg-[#131720] px-2.5 text-xs font-medium text-[#F8FAFC] focus:border-[#E50914] focus:outline-none cursor-pointer"
                  >
                    <option value="rank">Featured Order</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest First</option>
                  </select>
                </label>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="mt-7 rounded-xl border border-white/10 bg-[#131720] p-8 text-center">
                <p className="text-sm text-slate-300">
                  No titles match the {selectedGenre} filter in this tab.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedGenre('All')}
                  className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-md border border-white/12 bg-[#0A0C10] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-white/25 transition-colors cursor-pointer"
                >
                  Show All Genres
                </button>
              </div>
            ) : (
              <motion.div
                key={`${activeTab}-${selectedGenre}-${sortBy}`}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                className="mt-7 space-y-6"
              >
                {/* Featured #1 Spotlight Card */}
                {spotlightItem && (
                  <article className="overflow-hidden rounded-xl border border-white/10 bg-[#131720]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      <button
                        type="button"
                        onClick={() => setSelectedTitle(spotlightItem)}
                        aria-label={`Inspect ${spotlightItem.title} availability and details`}
                        className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[320px] lg:col-span-7 overflow-hidden bg-[#0A0C10] text-left cursor-pointer group"
                      >
                        {(spotlightItem.backdropUrl || spotlightItem.posterUrl) &&
                        !brokenImages[`spot-${spotlightItem.id}`] ? (
                          <Image
                            src={
                              (spotlightItem.backdropUrl ||
                                spotlightItem.posterUrl) as string
                            }
                            alt={`${spotlightItem.title} scene`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 640px"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              markImageBroken(`spot-${spotlightItem.id}`)
                            }
                            className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#161B26] to-[#0A0C10] p-6">
                            <Film
                              className="h-8 w-8 text-slate-500"
                              aria-hidden="true"
                            />
                            <span className="text-sm font-medium text-slate-400">
                              {spotlightItem.title}
                            </span>
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#131720] via-[#131720]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#131720]/25 lg:to-[#131720]"
                        />
                      </button>

                      <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-7">
                        <div>
                          <p className="text-xs font-semibold text-[#E50914]">
                            {activeTabMeta.spotlightKicker}
                          </p>
                          <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC] text-balance">
                            <button
                              type="button"
                              onClick={() => setSelectedTitle(spotlightItem)}
                              className="text-left hover:underline underline-offset-4 cursor-pointer"
                            >
                              {spotlightItem.title}
                            </button>
                          </h3>

                          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-400 tabular-nums">
                            <span>{spotlightItem.year}</span>
                            {spotlightItem.rating > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 text-slate-200 font-medium">
                                  <Star
                                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                                    aria-hidden="true"
                                  />
                                  {spotlightItem.rating.toFixed(1)}
                                </span>
                              </>
                            )}
                            {spotlightItem.runtimeLabel && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{spotlightItem.runtimeLabel}</span>
                              </>
                            )}
                            {spotlightItem.genres.length > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{spotlightItem.genres.join(' / ')}</span>
                              </>
                            )}
                          </div>

                          {spotlightItem.overview && (
                            <p className="mt-4 text-sm leading-relaxed text-slate-300 line-clamp-4">
                              {spotlightItem.overview}
                            </p>
                          )}

                          {(spotlightItem.director ||
                            spotlightItem.cast.length > 0) && (
                            <p className="mt-4 border-t border-white/8 pt-3 text-xs text-slate-400">
                              {spotlightItem.director && (
                                <span>
                                  {spotlightItem.mediaType === 'tv'
                                    ? 'Creator: '
                                    : 'Director: '}
                                  <span className="text-slate-200">
                                    {spotlightItem.director}
                                  </span>
                                </span>
                              )}
                              {spotlightItem.director &&
                                spotlightItem.cast.length > 0 && (
                                  <span aria-hidden="true"> · </span>
                                )}
                              {spotlightItem.cast.length > 0 && (
                                <span>
                                  Cast:{' '}
                                  <span className="text-slate-200">
                                    {spotlightItem.cast.join(', ')}
                                  </span>
                                </span>
                              )}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
                          <button
                            type="button"
                            onClick={() => setSelectedTitle(spotlightItem)}
                            className="inline-flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#E50914] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:bg-[#f6121d] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Globe
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Where to Watch</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleWatchlist(spotlightItem)}
                            aria-label={
                              isItemSaved(spotlightItem)
                                ? `Remove ${spotlightItem.title} from watchlist`
                                : `Save ${spotlightItem.title} to watchlist`
                            }
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-white/12 bg-[#0A0C10] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/25 hover:text-[#F8FAFC] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {isItemSaved(spotlightItem) ? (
                              <>
                                <Check
                                  className="h-4 w-4 text-emerald-400"
                                  aria-hidden="true"
                                />
                                <span>Saved</span>
                              </>
                            ) : (
                              <>
                                <Bookmark
                                  className="h-4 w-4"
                                  aria-hidden="true"
                                />
                                <span>Save</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )}

                {/* Secondary Ranked Grid */}
                {gridItems.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {gridItems.map((item, idx) => {
                      const rankNumber = String(idx + 2).padStart(2, '0');
                      const saved = isItemSaved(item);
                      const imageSrc = item.backdropUrl || item.posterUrl;
                      const showMedia =
                        imageSrc && !brokenImages[`card-${item.id}`];

                      return (
                        <article
                          key={`${activeTab}-${item.mediaType}-${item.id}`}
                          className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#131720] transition-colors hover:border-white/20"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedTitle(item)}
                            aria-label={`Check regional availability for ${item.title}`}
                            className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0C10] text-left cursor-pointer group"
                          >
                            {showMedia ? (
                              <Image
                                src={imageSrc}
                                alt={`${item.title} preview`}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  markImageBroken(`card-${item.id}`)
                                }
                                className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                              />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[#161B26] to-[#0A0C10] p-4 text-center">
                                <Film
                                  className="h-6 w-6 text-slate-500"
                                  aria-hidden="true"
                                />
                                <span className="text-xs font-medium text-slate-400 line-clamp-1">
                                  {item.title}
                                </span>
                              </div>
                            )}
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#131720] via-transparent to-transparent"
                            />
                          </button>

                          <div className="flex flex-1 flex-col p-4 sm:p-5">
                            <div className="flex items-center gap-2 text-xs text-slate-400 tabular-nums">
                              <span className="font-semibold text-slate-200">
                                {rankNumber}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{item.year}</span>
                              {item.rating > 0 && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 text-slate-200">
                                    <Star
                                      className="h-3 w-3 fill-amber-400 text-amber-400"
                                      aria-hidden="true"
                                    />
                                    {item.rating.toFixed(1)}
                                  </span>
                                </>
                              )}
                              {item.runtimeLabel && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.runtimeLabel}</span>
                                </>
                              )}
                            </div>

                            <h3 className="mt-1.5 font-display text-base font-semibold text-[#F8FAFC] line-clamp-1">
                              <button
                                type="button"
                                onClick={() => setSelectedTitle(item)}
                                className="text-left hover:underline underline-offset-4 cursor-pointer"
                              >
                                {item.title}
                              </button>
                            </h3>

                            {item.genres.length > 0 && (
                              <p className="mt-1 text-xs text-slate-400 line-clamp-1">
                                {item.genres.join(' · ')}
                              </p>
                            )}

                            {item.overview && (
                              <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-300 line-clamp-2">
                                {item.overview}
                              </p>
                            )}

                            {(item.director || item.cast.length > 0) && (
                              <p className="mt-3 border-t border-white/8 pt-2.5 text-[11px] text-slate-400 line-clamp-1">
                                {item.director && (
                                  <span>
                                    {item.mediaType === 'tv'
                                      ? 'Creator: '
                                      : 'Dir: '}
                                    <span className="text-slate-300">
                                      {item.director}
                                    </span>
                                  </span>
                                )}
                                {item.director && item.cast.length > 0 && (
                                  <span aria-hidden="true"> · </span>
                                )}
                                {item.cast.length > 0 && (
                                  <span>
                                    Cast:{' '}
                                    <span className="text-slate-300">
                                      {item.cast.join(', ')}
                                    </span>
                                  </span>
                                )}
                              </p>
                            )}

                            <div className="mt-auto pt-4 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedTitle(item)}
                                className="inline-flex flex-1 min-h-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-md bg-white/8 px-3 py-2 text-xs font-medium text-[#F8FAFC] hover:bg-white/14 transition-colors whitespace-nowrap cursor-pointer"
                              >
                                <Globe
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>Where to Watch</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleToggleWatchlist(item)}
                                aria-label={
                                  saved
                                    ? `Remove ${item.title} from watchlist`
                                    : `Save ${item.title} to watchlist`
                                }
                                className="inline-flex min-h-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-md border border-white/10 bg-[#0A0C10] px-3.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-[#F8FAFC] transition-colors whitespace-nowrap cursor-pointer"
                              >
                                {saved ? (
                                  <>
                                    <Check
                                      className="h-3.5 w-3.5 text-emerald-400"
                                      aria-hidden="true"
                                    />
                                    <span>Saved</span>
                                  </>
                                ) : (
                                  <>
                                    <Bookmark
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>Save</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </>
        )}
      </div>

      <TitleAvailabilityModal
        title={selectedTitle}
        onClose={() => setSelectedTitle(null)}
      />
    </section>
  );
}
