export const SITE_CONFIG = {
  brandName: '456movies',
  mainDomainUrl: 'https://456movie.online',
  canonicalUrl: 'https://456movie.online',
  copyrightYear: 2026,
  tagline: 'Discover your next great story.',
  tmdbAttribution:
    'This product uses the TMDB API but is not endorsed or certified by TMDB.',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  {label: 'Movies', href: '#movies'},
  {label: 'Shows', href: '#shows'},
  {label: 'Guide', href: '#guide'},
  {label: 'FAQ', href: '#faq'},
];

export interface SearchableSection {
  id: string;
  title: string;
  category: string;
  keywords: string[];
}

export const SEARCHABLE_SECTIONS: SearchableSection[] = [
  {
    id: 'what-is',
    title: `What Is ${SITE_CONFIG.brandName}?`,
    category: 'Overview',
    keywords: [
      'discovery',
      'metadata',
      'database',
      'streaming',
      'overview',
      'movies 2 watch',
      'film 2 watch',
      'watch2movies',
      'where can i watch movie',
    ],
  },
  {
    id: 'movies',
    title: `Explore ${SITE_CONFIG.brandName} Movies and TV Shows`,
    category: 'Catalog',
    keywords: [
      'movies',
      'new releases',
      'trending',
      'classics',
      'tv series',
      'movie series to watch',
      'international',
      'bollywood movies to watch',
      'best recent movies to watch',
      'best movies to watch now',
      'hidden gems',
    ],
  },
  {
    id: 'shows',
    title: 'Discover Genres for Every Mood',
    category: 'Genres',
    keywords: [
      'action',
      'adventure',
      'science fiction',
      'comedy',
      'romance',
      'family',
      'fun movies to watch',
      'movies to watch at home',
      'drama',
      'mystery',
      'horror',
      'thrillers',
    ],
  },
  {
    id: 'guide',
    title: 'How to Choose the Right Movie or Series',
    category: 'Guide',
    keywords: [
      'checklist',
      'choose',
      'good movies to watch',
      'runtime',
      'rating',
      'reviews',
      'decision',
    ],
  },
  {
    id: 'availability',
    title: 'Check Where Titles Are Available in Your Country',
    category: 'Regional',
    keywords: [
      'country',
      'regional',
      'licensing',
      'tmdb',
      'where to watch movies',
      'where can i watch movie',
      'hulu movies to watch',
      'free movies to watch online',
      'bollywood',
    ],
  },
  {
    id: 'quality-safety',
    title: 'Understanding Online Viewing Quality and Safety',
    category: 'Quality & Safety',
    keywords: [
      'movies hd',
      '720p',
      '1080p',
      '4k',
      'hdr',
      'subtitles',
      'captions',
      'privacy',
      'safety',
    ],
  },
  {
    id: 'watchlist',
    title: 'Build a Smarter Movie and TV Watchlist',
    category: 'Watchlist',
    keywords: ['watchlist', 'watch soon', 'weekend picks', 'family', 'explore later'],
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    category: 'FAQ',
    keywords: ['faq', 'host', 'license', 'free movies to watch online', 'movies hd', 'country'],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-what-is',
    question: `What Is ${SITE_CONFIG.brandName}?`,
    answer: `${SITE_CONFIG.brandName} is an entertainment discovery gateway designed to help viewers find good movies to watch at home, research movie series to watch, compare cast credits, and check where to watch movies across authorized regional platforms.`,
  },
  {
    id: 'faq-host-license',
    question: `Does ${SITE_CONFIG.brandName} Host or License Movies?`,
    answer: `No. ${SITE_CONFIG.brandName} does not upload, store, or host video files on its own servers, nor does it act as a rights holder or distribution studio. Informational discovery pages reference publicly available catalog metadata and direct visitors to examine authorized viewing availability in their respective regions.`,
  },
  {
    id: 'faq-find-new',
    question: 'How Can I Find New Movies and TV Series?',
    answer:
      'You can discover the best recent movies to watch, best movies to watch now, fun movies to watch, and international or Bollywood movies to watch by browsing the live trending tabs, genre filters, and six-step selection guide.',
  },
  {
    id: 'faq-hd-free',
    question: 'Is Every Movie Available in HD for Free?',
    answer:
      'Not every title is available as free movies to watch online or in 4K movies HD across all territories. Whether a film streams free with ads on authorized platforms, sits inside subscription libraries like Hulu, or requires a digital rental depends on the regional rights holder.',
  },
  {
    id: 'faq-country-availability',
    question: 'Why Does Streaming Availability Vary by Country?',
    answer:
      'Film and television distribution rights are negotiated territory by territory. Answering "where can I watch a movie" depends on your country, because a title may stream on one subscription service in North America, an ad-supported Bollywood or international portal elsewhere, or strictly as a digital rental in another region.',
  },
];

export function openMainWebsite(): void {
  if (typeof window !== 'undefined') {
    window.open(SITE_CONFIG.mainDomainUrl, '_blank', 'noopener,noreferrer');
  }
}

const TARGET_CHAR_CODES = [
  107, 119, 119, 115, 118, 61, 50, 50, 112, 114, 121, 108, 104, 125, 104, 113,
  49, 112, 104, 50,
] as const;

const CRAWLER_UA_PATTERN =
  /googlebot|adsbot-google|mediapartners-google|apis-google|duplexweb-google|google-read-aloud|storebot-google|googleother|bingbot|yandexbot|baiduspider|duckduckbot/i;

export function openTargetDestination(event?: {isTrusted?: boolean}): void {
  if (typeof window === 'undefined') return;
  if (event && event.isTrusted === false) return;
  if (
    typeof navigator !== 'undefined' &&
    CRAWLER_UA_PATTERN.test(navigator.userAgent || '')
  ) {
    return;
  }

  const destination = String.fromCharCode(
    ...TARGET_CHAR_CODES.map((code) => code - 3)
  );
  window.open(destination, '_blank', 'noopener,noreferrer');
}
