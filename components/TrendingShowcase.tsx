'use client';

import {Film, Star} from 'lucide-react';
import {motion} from 'motion/react';
import Image from 'next/image';
import {useMemo, useState} from 'react';
import TitleAvailabilityModal from '@/components/TitleAvailabilityModal';
import {SITE_CONFIG, openMainWebsite} from '@/lib/site-config';
import type {TmdbTitle} from '@/lib/tmdb';

type ShowcaseTab = 'trending' | 'releases2026' | 'popularTv' | 'topRated';

interface TrendingShowcaseProps {
  trendingMovies: TmdbTitle[];
  releases2026: TmdbTitle[];
  popularTv: TmdbTitle[];
  topRatedMovies?: TmdbTitle[];
}

const TAB_CONFIG: {id: ShowcaseTab; label: string}[] = [
  {id: 'trending', label: 'Trending'},
  {id: 'releases2026', label: '2026 Releases'},
  {id: 'popularTv', label: 'Popular TV'},
  {id: 'topRated', label: 'Top Rated'},
];

export default function TrendingShowcase({
  trendingMovies,
  releases2026,
  popularTv,
  topRatedMovies = [],
}: TrendingShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('trending');
  const [selectedTitle, setSelectedTitle] = useState<TmdbTitle | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const items = useMemo(() => {
    if (activeTab === 'releases2026') return releases2026.slice(0, 6);
    if (activeTab === 'popularTv') return popularTv.slice(0, 6);
    if (activeTab === 'topRated') return topRatedMovies.slice(0, 6);
    return trendingMovies.slice(0, 6);
  }, [activeTab, trendingMovies, releases2026, popularTv, topRatedMovies]);

  const hasAnyCatalogData =
    trendingMovies.length > 0 ||
    releases2026.length > 0 ||
    popularTv.length > 0 ||
    topRatedMovies.length > 0;

  function markImageBroken(key: string) {
    setBrokenImages((prev) => ({...prev, [key]: true}));
  }

  return (
    <section
      id="catalog"
      aria-labelledby="trending-showcase-heading"
      className="border-b border-white/10 bg-[#0A0C10]"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center">
          <h2
            id="trending-showcase-heading"
            className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#F8FAFC]"
          >
            Trending on {SITE_CONFIG.brandName}
          </h2>

          {hasAnyCatalogData && (
            <div className="mt-5 flex justify-center">
              <div
                role="tablist"
                aria-label="Discovery catalog tabs"
                className="inline-flex flex-wrap justify-center gap-1 rounded-lg border border-white/10 bg-[#131720] p-1"
              >
                {TAB_CONFIG.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
            </div>
          )}
        </div>

        {!hasAnyCatalogData ? (
          <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-white/10 bg-[#131720] p-6 sm:p-8 text-center">
            <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Live TMDB Catalog Ready for Activation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Add <code className="font-mono text-xs text-[#F8FAFC]">TMDB_API_KEY</code>{' '}
              in your Vercel Environment Variables and redeploy to display the
              live trending movie and TV posters here.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#watchlist"
                className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#E50914] px-5 py-2 text-sm font-semibold text-[#F8FAFC] hover:bg-[#f6121d] transition-colors whitespace-nowrap"
              >
                Open Watchlist Planner
              </a>
              <button
                type="button"
                onClick={openMainWebsite}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-white/12 bg-[#0A0C10] px-5 py-2 text-sm font-medium text-slate-200 hover:border-white/25 hover:text-[#F8FAFC] transition-colors whitespace-nowrap cursor-pointer"
              >
                Visit {SITE_CONFIG.brandName}
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            key={activeTab}
            initial={{opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {items.map((item) => {
              const imageKey = `${activeTab}-${item.mediaType}-${item.id}`;
              const posterSrc = item.posterUrl || item.backdropUrl;
              const showPoster = posterSrc && !brokenImages[imageKey];
              const genreLabel =
                item.genres.length > 0
                  ? item.genres.slice(0, 2).join(' / ')
                  : item.mediaType === 'tv'
                    ? 'TV Series'
                    : 'Movie';

              return (
                <button
                  key={imageKey}
                  type="button"
                  onClick={() => setSelectedTitle(item)}
                  aria-label={`${item.title} (${item.year}) — check where to watch`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#131720] text-left transition-all duration-200 hover:-translate-y-1 hover:border-white/25 cursor-pointer"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#0A0C10]">
                    {showPoster ? (
                      <Image
                        src={posterSrc}
                        alt={`${item.title} poster`}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                        referrerPolicy="no-referrer"
                        onError={() => markImageBroken(imageKey)}
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#161B26] to-[#0A0C10] p-4 text-center">
                        <Film
                          className="h-7 w-7 text-slate-500"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-slate-400 line-clamp-2">
                          {item.title}
                        </span>
                      </div>
                    )}

                    {item.rating > 0 && (
                      <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0A0C10]/85 px-2 py-0.5 text-[11px] font-semibold text-[#F8FAFC] backdrop-blur-sm tabular-nums">
                        <Star
                          className="h-3 w-3 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                        {item.rating.toFixed(1)}
                      </span>
                    )}
                  </div>

                  <div className="w-full px-3 py-3 bg-[#131720]">
                    <h3 className="font-display text-sm font-semibold text-[#F8FAFC] truncate">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center justify-between gap-2 text-xs text-slate-400 tabular-nums">
                      <span className="shrink-0">{item.year}</span>
                      <span className="truncate text-right">{genreLabel}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </div>

      <TitleAvailabilityModal
        title={selectedTitle}
        onClose={() => setSelectedTitle(null)}
      />
    </section>
  );
}
