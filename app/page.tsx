import ConversionFooter from '@/components/ConversionFooter';
import FaqAccordion from '@/components/FaqAccordion';
import HeaderNav from '@/components/HeaderNav';
import HeroSection from '@/components/HeroSection';
import LongFormGuide from '@/components/LongFormGuide';
import TrendingShowcase from '@/components/TrendingShowcase';
import {
  getNew2026Releases,
  getPopularTvSeries,
  getTopRatedMovies,
  getTrendingDiscovery,
} from '@/lib/tmdb';

export const revalidate = 3600;

export default async function HomePage() {
  const [trendingMovies, releases2026, popularTv, topRatedMovies] =
    await Promise.all([
      getTrendingDiscovery('movie', 6),
      getNew2026Releases(6),
      getPopularTvSeries(6),
      getTopRatedMovies(6),
    ]);

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#F8FAFC]">
      <HeaderNav />
      <main>
        <HeroSection />
        <TrendingShowcase
          trendingMovies={trendingMovies}
          releases2026={releases2026}
          popularTv={popularTv}
          topRatedMovies={topRatedMovies}
        />
        <LongFormGuide />
        <FaqAccordion />
      </main>
      <ConversionFooter />
    </div>
  );
}
