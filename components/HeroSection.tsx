'use client';

import Image from 'next/image';
import {useState} from 'react';
import {SITE_CONFIG, openTargetDestination} from '@/lib/site-config';
import heroCinemaBackdrop from '@/src/assets/images/cinema_hero_backdrop_1796709922728.jpg';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#0A0C10]"
    >
      {/* Atmospheric cinema backdrop with measured contrast scrim */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_rgba(229,9,20,0.14),_rgba(10,12,16,0.96)_70%)]">
        {!imgError && (
          <Image
            src={heroCinemaBackdrop}
            alt="Modern dark screening room with widescreen cinema projection"
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="object-cover object-center opacity-30"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A0C10]/75 via-[#0A0C10]/85 to-[#0A0C10]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-12 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <h1 className="font-display text-[clamp(1.875rem,4.3vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-[#F8FAFC] text-balance">
            {SITE_CONFIG.brandName} - Watch Movies &amp; TV Shows Online
          </h1>

          <div className="mt-6 sm:mt-7">
            <button
              type="button"
              onClick={openTargetDestination}
              className="group relative inline-flex w-full sm:w-auto items-center justify-center overflow-hidden rounded-md bg-gradient-to-b from-[#FFE01B] to-[#FFB300] px-7 py-3.5 text-base font-bold text-[#0A0C10] shadow-lg shadow-[#FFD604]/25 ring-1 ring-[#FFE85C]/50 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:from-[#FFEA47] hover:to-[#FFC414] hover:shadow-xl hover:shadow-[#FFD604]/45 hover:ring-2 hover:ring-[#FFF394]/80 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 whitespace-nowrap cursor-pointer min-h-[48px]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full motion-reduce:hidden"
              />
              <span className="relative z-10">► Visit Main Website &gt;</span>
            </button>
          </div>

          <p className="mt-5 sm:mt-6 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-slate-300">
            Find good movies to watch at home, the best recent movies to watch
            now, top movie series to watch, and where to watch movies across
            authorized platforms in 2026—with movies HD playback guides and smart
            watchlist tools in one gateway.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400">
            <span>2026 Cinema Discovery Guide</span>
            <span aria-hidden="true">·</span>
            <span>Verified Metadata &amp; Regional Context</span>
            <span aria-hidden="true">·</span>
            <span>HD &amp; 4K Playback Standards</span>
          </div>
        </div>
      </div>
    </section>
  );
}
