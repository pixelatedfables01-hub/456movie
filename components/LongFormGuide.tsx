import Image from 'next/image';
import {SITE_CONFIG} from '@/lib/site-config';
import WatchlistPlanner from '@/components/WatchlistPlanner';

const GUIDE_CHAPTERS = [
  {num: '01', label: `What Is ${SITE_CONFIG.brandName}?`, href: '#what-is'},
  {num: '02', label: 'Movies & TV Catalog', href: '#movies'},
  {num: '03', label: 'Genres by Mood', href: '#shows'},
  {num: '04', label: '6-Step Checklist', href: '#guide'},
  {num: '05', label: 'Country Availability', href: '#availability'},
  {num: '06', label: 'HD Quality & Safety', href: '#quality-safety'},
  {num: '07', label: 'Smart Watchlist', href: '#watchlist'},
  {num: '08', label: 'Final Thoughts', href: '#final-thoughts'},
];

const DECISION_STEPS = [
  {
    num: '01',
    title: 'Define your available time window',
    detail:
      'Decide before browsing whether you want a compact 95-minute feature film, an epic three-hour director cut, or a serialized drama that spans multiple evenings.',
    cue: 'Quick check: Match runtime to your evening schedule first.',
  },
  {
    num: '02',
    title: 'Identify the primary mood and pacing',
    detail:
      'Separate high-tempo escapism from deliberate character studies. Knowing whether your group wants tension, warmth, or investigative mystery prevents endless scrolling.',
    cue: 'Quick check: Agree on tone before opening any catalog.',
  },
  {
    num: '03',
    title: 'Check verified genre tags and sub-themes',
    detail:
      'Look past broad labels. A thriller tagged with courtroom drama delivers a very different viewing experience than a survival thriller set in an isolated wilderness.',
    cue: 'Quick check: Read two sub-genres beyond the primary category.',
  },
  {
    num: '04',
    title: 'Review release year, cast, and creative team',
    detail:
      'Examining the director, screenwriter, and ensemble cast often predicts tone and visual craft far more reliably than a single promotional trailer.',
    cue: 'Quick check: Look for directors or writers you already trust.',
  },
  {
    num: '05',
    title: 'Scan content ratings and audio options',
    detail:
      'Verify age classifications, language tracks, and subtitle availability early—especially when planning a shared household screening or watching international cinema.',
    cue: 'Quick check: Confirm subtitle or dub tracks before pressing play.',
  },
  {
    num: '06',
    title: 'Confirm regional availability and stream tier',
    detail:
      'Verify whether the title is included in an active subscription, available via ad-supported streaming, or offered as a digital rental in your territory.',
    cue: 'Quick check: Use country filters to avoid dead-end listings.',
  },
];

const QUALITY_TIERS = [
  {
    resolution: '720p HD',
    dimensions: '1280 × 720',
    bandwidth: '3–5 Mbps',
    bestFor: 'Mobile screens, travel connections, and older laptops',
  },
  {
    resolution: '1080p Full HD',
    dimensions: '1920 × 1080',
    bandwidth: '5–10 Mbps',
    bestFor: 'Tablets, desktop monitors, and standard living-room TVs',
  },
  {
    resolution: '4K Ultra HD + HDR',
    dimensions: '3840 × 2160',
    bandwidth: '20–25 Mbps',
    bestFor: 'Large OLED/QLED displays, projectors, and home cinema audio',
  },
];

const WATCHLIST_TIERS = [
  {
    num: '01',
    label: 'Watch soon',
    detail:
      'High-priority films or current series episodes you plan to finish this week before social media spoilers circulate.',
  },
  {
    num: '02',
    label: 'Weekend picks',
    detail:
      'Longer features, prestige dramas, or multi-episode arcs that benefit from unhurried evening viewing and focused sound.',
  },
  {
    num: '03',
    label: 'Watch with family',
    detail:
      'Broadly appealing comedies, animated features, and approachable adventures vetted for shared living-room movie nights.',
  },
  {
    num: '04',
    label: 'Explore later',
    detail:
      'Festival buzz, international classics, and deep-cut genre titles worth bookmarking for future rainy-day discovery.',
  },
];

export default function LongFormGuide() {
  const brand = SITE_CONFIG.brandName;

  return (
    <article className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
      {/* Engaging Editorial Introduction + Quick Chapter Index */}
      <section
        aria-label="Editorial guide introduction"
        className="rounded-xl border border-white/10 bg-[#131720] p-5 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-[#F8FAFC]">
              A calmer, smarter way to pick good movies to watch at home in
              2026.
            </p>
            <p className="mt-3 text-xs sm:text-sm text-slate-400">
              Editorial Discovery Guide · Catalog Strategy · Regional
              Availability · HD &amp; 4K Viewing Safety
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-base leading-[1.8] text-slate-200">
              Modern viewers have access to more films and serialized television
              than at any point in cinema history, yet picking good movies to
              watch or deciding on the best movies to watch now on a Tuesday
              night often feels harder than ever. Catalogs shift quietly
              between services, release schedules overlap across continents, and
              fragmented search bars make finding movies to watch at home slower
              than it should be.
            </p>
            <p className="text-base leading-[1.8] text-slate-300">
              {brand} exists to bring clarity back to entertainment discovery.
              Built as a fast, structured reference gateway for 2026 audiences,
              this guide helps you find the best recent movies to watch,
              compelling movie series to watch, and clear answers on where to
              watch movies in your country, along with movies HD playback
              standards and safety checks before you press play.
            </p>
          </div>
        </div>

        {/* Chapter Quick-Jump Index */}
        <nav
          aria-label="Editorial guide chapters"
          className="mt-7 border-t border-white/10 pt-5"
        >
          <p className="text-xs font-semibold text-slate-400 mb-3">
            In this guide
          </p>
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
            {GUIDE_CHAPTERS.map((chapter) => (
              <a
                key={chapter.href}
                href={chapter.href}
                className="flex min-h-[44px] items-center gap-2 rounded-lg border border-white/8 bg-[#0A0C10]/60 px-3 py-2 text-xs sm:text-sm text-slate-300 hover:border-white/25 hover:text-[#F8FAFC] transition-colors"
              >
                <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums shrink-0">
                  {chapter.num}
                </span>
                <span className="truncate">{chapter.label}</span>
              </a>
            ))}
          </div>
        </nav>
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: What Is [YOUR BRAND NAME]? */}
      <section id="what-is" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            What Is {brand}?
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            01 / Overview
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base leading-[1.8] text-slate-300">
              {brand} is an online entertainment discovery and reference gateway
              created to help audiences research movies, television series,
              cast filmographies, release dates, and viewing formats from a
              single, uncluttered starting point. Instead of overwhelming
              visitors with auto-playing trailers or intrusive pop-ups, the
              platform organizes screen culture into clear, scannable pathways
              so you can evaluate what a title is about before deciding where to
              watch it.
            </p>
            <p className="text-base leading-[1.8] text-slate-300">
              Understanding the distinction between an entertainment discovery
              database and a direct streaming host is essential for navigating
              the modern web safely. A streaming provider licenses broadcast or
              on-demand rights from studios and delivers encrypted video files
              to paying subscribers or ad-supported viewers. By contrast, a
              discovery and metadata platform indexes structured film and
              television records—such as synopses, runtimes, episode counts,
              production years, genre classifications, and regional availability
              indicators—so readers can research titles independently across the
              broader market.
            </p>
            <p className="text-base leading-[1.8] text-slate-300">
              In short, {brand} functions as your editorial compass rather than
              a closed media vault. Whether you type quick discovery shortcuts
              like &ldquo;movies 2 watch&rdquo;, &ldquo;film 2 watch&rdquo;, or
              &ldquo;watch2movies&rdquo; while searching for an evening pick, or
              simply ask &ldquo;where can I watch a movie tonight?&rdquo;,
              starting with clean metadata saves time and helps you choose
              movies to watch with confidence.
            </p>
          </div>

          <aside className="lg:col-span-5 rounded-xl border border-white/10 bg-[#131720] p-6 space-y-5">
            <div>
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                Discovery &amp; Metadata Gateway
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-slate-300">
                Organizes verified synopses, cast and director credits, genre
                classifications, runtimes, and regional availability indicators
                so you can compare titles cleanly in one place.
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Role: Research &amp; routing · Zero hosted video files
              </p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                Authorized Streaming Providers
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-slate-300">
                Hold territory-specific studio licenses to deliver encrypted
                playback, subscription libraries, ad-supported streams, or
                digital rentals directly to your viewing devices.
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Role: Licensed playback · Country-specific rights
              </p>
            </div>
          </aside>
        </div>
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: Explore [YOUR BRAND NAME] Movies and TV Shows */}
      <section id="movies" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Explore {brand} Movies and TV Shows
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            02 / Catalog Lanes
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-base leading-[1.8] text-slate-300">
              Great viewing habits rely on variety. Relying solely on a single
              algorithmic home screen tends to trap audiences inside repetitive
              recommendations. Exploring the broader {brand} catalog index opens
              up six distinct discovery lanes tailored to different viewing
              occasions:
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li className="rounded-lg border border-white/10 bg-[#131720] p-4 text-sm leading-[1.7] text-slate-300">
                <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums">
                  01
                </span>
                <strong className="mt-0.5 block font-display text-sm font-semibold text-[#F8FAFC] mb-1">
                  New releases
                </strong>
                Stay current with the best recent movies to watch transitioning
                from theaters to home screens, newly premiered original
                features, and fresh 2026 digital storefronts.
              </li>
              <li className="rounded-lg border border-white/10 bg-[#131720] p-4 text-sm leading-[1.7] text-slate-300">
                <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums">
                  02
                </span>
                <strong className="mt-0.5 block font-display text-sm font-semibold text-[#F8FAFC] mb-1">
                  Trending entertainment
                </strong>
                See the best movies to watch now and limited series driving
                cultural conversation this week, backed by audience momentum
                rather than paid banner placements.
              </li>
              <li className="rounded-lg border border-white/10 bg-[#131720] p-4 text-sm leading-[1.7] text-slate-300">
                <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums">
                  03
                </span>
                <strong className="mt-0.5 block font-display text-sm font-semibold text-[#F8FAFC] mb-1">
                  Classic favorites
                </strong>
                Revisit defining cinema from past decades, restored in crisp
                movies HD and 4K transfers that preserve original
                cinematography, color grading, and sound design.
              </li>
              <li className="rounded-lg border border-white/10 bg-[#131720] p-4 text-sm leading-[1.7] text-slate-300">
                <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums">
                  04
                </span>
                <strong className="mt-0.5 block font-display text-sm font-semibold text-[#F8FAFC] mb-1">
                  Popular TV series
                </strong>
                Browse multi-season dramas, tightly paced miniseries, and top
                movie series to watch with clear season breakdowns and episode
                runtime averages.
              </li>
              <li className="rounded-lg border border-white/10 bg-[#131720] p-4 text-sm leading-[1.7] text-slate-300">
                <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums">
                  05
                </span>
                <strong className="mt-0.5 block font-display text-sm font-semibold text-[#F8FAFC] mb-1">
                  International titles
                </strong>
                Discover acclaimed Bollywood movies to watch alongside cinema
                from South Korea, Japan, France, Spain, and Nordic studios,
                complete with subtitle and dubbing guidance.
              </li>
              <li className="rounded-lg border border-white/10 bg-[#131720] p-4 text-sm leading-[1.7] text-slate-300">
                <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums">
                  06
                </span>
                <strong className="mt-0.5 block font-display text-sm font-semibold text-[#F8FAFC] mb-1">
                  Hidden gems
                </strong>
                Uncover independent films, debut directorial projects, and
                thoughtful documentaries that earned strong critical acclaim
                without massive studio marketing budgets.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#131720]">
              <div className="relative aspect-[4/5] w-full bg-[#0A0C10]">
                <Image
                  src="/assets/aistudio/image_3d370dc3.png"
                  alt="Movies and TV shows discovery interface showing trending movies to watch at home, best recent movies to watch now, and HD title search on 456movies"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="border-t border-white/10 px-5 py-4 text-xs sm:text-sm leading-relaxed text-slate-400">
                Editorial discovery pairs accurate release metadata with
                trending movies to watch at home, series ratings, and HD search
                context.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: Discover Genres for Every Mood */}
      <section id="shows" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Discover Genres for Every Mood
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            03 / Genre Taxonomy
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-base leading-[1.75] text-slate-300">
          Genre categories work best when they reflect emotional tone and
          storytelling rhythm, not just broad marketing labels. Grouping titles
          by how they feel to watch makes selecting tonight&apos;s feature or
          weekend binge effortless.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131720] p-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Action, Adventure, and Science Fiction
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-slate-300">
                Built for kinetic energy and expansive world-building, this trio
                offers movies to watch high on visual ambition, expedition
                narratives, and speculative futures. Modern science fiction
                pairs large-scale visual effects with grounded questions about
                artificial intelligence and space exploration, making it ideal
                when you want immersive spectacle alongside crisp surround audio
                and widescreen cinematography.
              </p>
            </div>
            <p className="mt-5 border-t border-white/8 pt-3 text-xs text-slate-400">
              Best for: High-energy evenings &amp; widescreen 4K setups
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131720] p-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Comedy, Romance, and Family Entertainment
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-slate-300">
                When you want fun movies to watch at home with warmth, sharp
                dialogue, or shared laughter across generations, comedy and
                romance offer dependable relief from heavier news cycles.
                Today&apos;s standout family entertainment also bridges age gaps
                effectively—combining richly animated storytelling with layered
                humor that keeps both younger viewers and adults engaged.
              </p>
            </div>
            <p className="mt-5 border-t border-white/8 pt-3 text-xs text-slate-400">
              Best for: Group movie nights &amp; relaxed weekend viewing
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131720] p-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Drama, Mystery, Horror, and Thrillers
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-slate-300">
                For viewers drawn to tension, moral complexity, and atmospheric
                craft, prestige dramas and investigative mysteries reward close
                attention. Psychological thrillers and contemporary elevated
                horror lean heavily on pacing, sound design, and character
                psychology rather than cheap shock value—turning late-evening
                viewings into gripping, memorable experiences.
              </p>
            </div>
            <p className="mt-5 border-t border-white/8 pt-3 text-xs text-slate-400">
              Best for: Focused late-night watching &amp; serialized suspense
            </p>
          </div>
        </div>
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: How to Choose the Right Movie or Series */}
      <section id="guide" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            How to Choose the Right Movie or Series
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            04 / Decision Checklist
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-base leading-[1.75] text-slate-300">
          Spending thirty minutes reading plot blurbs only to abandon a film
          after fifteen minutes is a common streaming frustration. Use this
          practical six-step decision checklist to lock in a confident pick in
          under five minutes:
        </p>

        <ol className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {DECISION_STEPS.map((step) => (
            <li
              key={step.num}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131720] p-6"
            >
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold text-[#E50914] tabular-nums">
                    {step.num}.
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.75] text-slate-300">
                  {step.detail}
                </p>
              </div>
              <p className="mt-4 border-t border-white/8 pt-3 text-xs text-slate-400">
                {step.cue}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: Check Where Titles Are Available in Your Country */}
      <section id="availability" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Check Where Titles Are Available in Your Country
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            05 / Regional Rights
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base leading-[1.8] text-slate-300">
              One of the most frequent surprises for online viewers is learning
              that a film streaming in one country may be absent—or located on a
              completely different service—just across a border. That happens
              because studios, independent sales agents, and television networks
              negotiate distribution rights on a territory-by-territory basis.
              Exclusive streaming windows, theatrical holdbacks, and local
              broadcast agreements all shape when and where a title appears.
            </p>
            <p className="text-base leading-[1.8] text-slate-300">
              Reliable entertainment guides rely on structured catalog data,
              including TMDB metadata and regional watch-provider records, to
              answer where to watch movies accurately. Depending on your region,
              a title might appear among Hulu movies to watch on subscription
              plans, stream inside authorized ad-supported libraries offering
              free movies to watch online—including hubs where audiences can
              watch free Bollywood movies online legally—or appear as a digital
              rental storefront option.
            </p>
            <p className="text-base leading-[1.8] text-slate-300">
              Keep in mind that licensing agreements expire and renew on
              predictable monthly cycles. A catalog film leaving one service at
              the end of the quarter often reappears on an authorized
              ad-supported library or another subscription hub weeks later,
              making an up-to-date metadata gateway indispensable whenever you
              wonder where can I watch a movie without guesswork.
            </p>

            {/* Availability Tier Reference */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-lg border border-white/10 bg-[#131720] p-4">
                <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Subscription (SVOD)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Included with monthly plans such as Hulu, Netflix, or Prime
                  Video in supported countries.
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#131720] p-4">
                <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Free / Ad-Supported
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Authorized ad-supported portals and broadcaster apps offering
                  free movies to watch online.
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#131720] p-4">
                <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Rental &amp; Purchase
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  On-demand digital storefronts for recent theatrical releases
                  and 4K special editions.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#131720]">
              <div className="relative aspect-[4/5] w-full bg-[#0A0C10]">
                <Image
                  src="/assets/aistudio/image_42669ea2.png"
                  alt="Regional movie catalog with genre, HD quality, and language filters for finding where to watch movies, Bollywood movies, and international series online"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="border-t border-white/10 px-5 py-4 text-xs sm:text-sm leading-relaxed text-slate-400">
                Filterable catalog views help organize regional languages, HD
                quality standards, and local availability across territories.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: Understanding Online Viewing Quality and Safety */}
      <section id="quality-safety" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Understanding Online Viewing Quality and Safety
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            06 / Playback &amp; Privacy
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-base leading-[1.75] text-slate-300">
          Choosing a great film is only half the equation; playback fidelity and
          digital hygiene determine whether the experience feels cinematic or
          frustrating. Paying attention to resolution standards, accessibility
          tracks, and link safety protects both your viewing night and your
          personal devices.
        </p>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-white/10 bg-[#131720] p-6">
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              HD Video, Subtitles, and Device Compatibility
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-[1.8] text-slate-300">
              Whether you are checking movies HD options or 4K streams, online
              video generally scales across three core tiers: 720p HD, 1080p
              Full HD, and 4K Ultra HD with High Dynamic Range (HDR). Matching
              stream resolution to your screen size and broadband speed prevents
              mid-scene buffering while preserving sharp detail. Cleanly timed
              closed captions (CC), multi-language subtitle tracks, and dubbed
              or original audio channels ensure every viewer follows dialogue
              clearly across smart TVs, browsers, tablets, and streaming sticks.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#131720] p-6">
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Protect Your Privacy and Avoid Misleading Links
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-[1.8] text-slate-300">
              Search results for popular movies frequently attract misleading
              redirects, deceptive download buttons, and clone domains designed
              to harvest personal credentials or push unwanted browser
              extensions. Follow simple safety habits whenever researching
              titles online: verify the domain spelling in your browser address
              bar, avoid entering payment or email details on unverified mirror
              pages, reject unexpected software or codec installers, and stick
              to transparent metadata directories and authorized viewing
              services with clear privacy policies and HTTPS encryption.
            </p>
          </div>
        </div>

        {/* Mobile Quality Cards (zero horizontal scroll) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:hidden">
          {QUALITY_TIERS.map((tier) => (
            <div
              key={tier.resolution}
              className="rounded-xl border border-white/10 bg-[#131720] p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                  {tier.resolution}
                </span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {tier.dimensions} · {tier.bandwidth}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {tier.bestFor}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop Tabular Quality Reference */}
        <div className="mt-6 hidden sm:block overflow-x-auto rounded-xl border border-white/10 bg-[#131720]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-slate-400">
                <th className="px-5 py-3.5 font-semibold">Quality Tier</th>
                <th className="px-5 py-3.5 font-semibold">Pixel Dimensions</th>
                <th className="px-5 py-3.5 font-semibold">Recommended Speed</th>
                <th className="px-5 py-3.5 font-semibold">Ideal Screen Fit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 text-slate-300">
              {QUALITY_TIERS.map((tier) => (
                <tr key={tier.resolution}>
                  <td className="px-5 py-3.5 font-medium text-[#F8FAFC]">
                    {tier.resolution}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs sm:text-sm tabular-nums text-slate-300">
                    {tier.dimensions}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs sm:text-sm tabular-nums text-slate-300">
                    {tier.bandwidth}
                  </td>
                  <td className="px-5 py-3.5 text-slate-300">{tier.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: Build a Smarter Movie and TV Watchlist */}
      <section id="watchlist" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Build a Smarter Movie and TV Watchlist
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            07 / Watchlist Strategy
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-base leading-[1.75] text-slate-300">
          A single unsorted list of two hundred saved titles quickly turns into
          digital clutter. Dividing your queue into four clear priority tiers
          keeps recommendations actionable whenever you sit down to watch, and
          reviewing your list every few weeks removes the friction of deciding
          what to play next:
        </p>

        <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WATCHLIST_TIERS.map((tier) => (
            <li
              key={tier.label}
              className="rounded-xl border border-white/10 bg-[#131720] p-5"
            >
              <span className="font-mono text-[11px] font-semibold text-[#E50914] tabular-nums">
                {tier.num}
              </span>
              <strong className="mt-1 block font-display text-base font-semibold text-[#F8FAFC]">
                {tier.label}
              </strong>
              <p className="mt-2 text-sm leading-[1.7] text-slate-300">
                {tier.detail}
              </p>
            </li>
          ))}
        </ul>

        <WatchlistPlanner />
      </section>

      <hr className="my-12 sm:my-14 border-white/10" />

      {/* H2: Final Thoughts on [YOUR BRAND NAME] */}
      <section
        id="final-thoughts"
        className="scroll-mt-24 rounded-xl border border-white/10 bg-[#131720] p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Final Thoughts on {brand}
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            08 / Summary
          </span>
        </div>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          <p className="text-base leading-[1.8] text-slate-300">
            Finding great cinema and television does not require endless
            scrolling or guesswork. With {brand}, you gain a clear, reliable
            discovery starting point that organizes new releases, evergreen
            classics, global genres, regional availability context, and
            playback quality basics in one fast, distraction-free environment.
          </p>
          <p className="text-base leading-[1.8] text-slate-300">
            Pair thoughtful genre filtering with a prioritized four-tier
            watchlist and sound online safety habits, and every movie night
            becomes simpler to plan. Whether you are catching up on a
            critically acclaimed series or exploring an international hidden gem
            for the first time, start your search with clean information and
            enjoy the story ahead.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 text-xs sm:text-sm">
          <a
            href="#trending-showcase-heading"
            className="font-medium text-[#F8FAFC] hover:text-[#E50914] transition-colors"
          >
            Back to Trending Discovery ↑
          </a>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <a
            href="#faq"
            className="font-medium text-slate-300 hover:text-[#F8FAFC] transition-colors"
          >
            Read Frequently Asked Questions ↓
          </a>
        </div>
      </section>
    </article>
  );
}
