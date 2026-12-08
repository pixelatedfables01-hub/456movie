import type {Metadata, Viewport} from 'next';
import {FAQ_ITEMS, SITE_CONFIG} from '@/lib/site-config';
import './globals.css';

const pageTitle = `${SITE_CONFIG.brandName} - Watch Movies & TV Shows Online Ad-Free`;
const pageDescription = `Find good movies to watch at home, best recent movies to watch now, movie series, Bollywood picks, and where to watch movies in HD with ${SITE_CONFIG.brandName}.`;

export const viewport: Viewport = {
  themeColor: '#0A0C10',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalUrl),
  title: pageTitle,
  description: pageDescription,
  icons: {
    icon: [
      {url: '/favicon.ico', sizes: '48x48'},
      {url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png'},
      {url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png'},
      {url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png'},
      {url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png'},
      {url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png'},
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      {url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png'},
    ],
  },
  manifest: '/site.webmanifest',
  keywords: [
    'movies to watch',
    'movies to watch at home',
    'best movies to watch now',
    'best recent movies to watch',
    'good movies to watch',
    'fun movies to watch',
    'movie series to watch',
    'where to watch movies',
    'where can i watch movie',
    'free movies to watch online',
    'hulu movies to watch',
    'bollywood movies to watch',
    'movies hd',
    'movies 2 watch',
    'film 2 watch',
    'watch2movies',
    SITE_CONFIG.brandName,
  ],
  alternates: {
    canonical: SITE_CONFIG.canonicalUrl,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: SITE_CONFIG.canonicalUrl,
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/+$/, '');

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: SITE_CONFIG.brandName,
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
      sameAs: [baseUrl],
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      name: SITE_CONFIG.brandName,
      url: baseUrl,
      description: pageDescription,
      inLanguage: 'en-US',
      publisher: {
        '@id': `${baseUrl}/#organization`,
      },
    },
    {
      '@type': 'Article',
      '@id': `${baseUrl}/#guide`,
      headline: `${SITE_CONFIG.brandName} - Watch Movies & TV Shows Online: 2026 Editorial Discovery Guide`,
      description:
        'A calmer, smarter way to pick good movies to watch at home in 2026, covering trending catalogs, genre discovery, regional streaming availability, HD and 4K quality standards, and smart watchlist planning.',
      url: `${baseUrl}/#guide`,
      mainEntityOfPage: `${baseUrl}/`,
      datePublished: '2026-01-15T00:00:00Z',
      dateModified: '2026-12-07T00:00:00Z',
      inLanguage: 'en-US',
      image: [
        `${baseUrl}/assets/aistudio/image_3d370dc3.png`,
        `${baseUrl}/assets/aistudio/image_42669ea2.png`,
      ],
      author: {
        '@id': `${baseUrl}/#organization`,
      },
      publisher: {
        '@id': `${baseUrl}/#organization`,
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${baseUrl}/#faq`,
      url: `${baseUrl}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

const extensionGuardScript = `(function(){try{var d=Object.getOwnPropertyDescriptor(window,'fetch');if(d&&d.get&&!d.set&&d.configurable){var g=d.get,o=null;Object.defineProperty(window,'fetch',{configurable:true,enumerable:d.enumerable,get:function(){return o!==null?o:g.call(window);},set:function(v){o=v;}});}window.addEventListener('error',function(e){if(e&&typeof e.filename==='string'&&e.filename.indexOf('chrome-extension://')===0){e.preventDefault();e.stopImmediatePropagation();}},true);}catch(_){}})();`;

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{__html: extensionGuardScript}} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData)}}
        />
      </head>
      <body className="min-h-screen bg-[#0A0C10] text-[#F8FAFC] antialiased selection:bg-[#E50914] selection:text-[#F8FAFC]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
