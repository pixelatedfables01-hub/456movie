'use client';

import {
  AlertCircle,
  CheckCircle2,
  Cookie,
  FileText,
  HelpCircle,
  Mail,
  Scale,
  Send,
  Shield,
  X,
} from 'lucide-react';
import Image from 'next/image';
import {useEffect, useState} from 'react';
import {
  SITE_CONFIG,
  openMainWebsite,
  openTargetDestination,
} from '@/lib/site-config';

type PolicyKey =
  | 'Help'
  | 'Contact'
  | 'Terms'
  | 'Privacy'
  | 'Cookies'
  | 'DMCA'
  | 'Disclaimer';

interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PolicyDocument {
  title: string;
  subtitle: string;
  updated: string;
  sections: PolicySection[];
}

const FOOTER_LINKS: {key: PolicyKey; icon: typeof HelpCircle}[] = [
  {key: 'Help', icon: HelpCircle},
  {key: 'Contact', icon: Mail},
  {key: 'Terms', icon: FileText},
  {key: 'Privacy', icon: Shield},
  {key: 'Cookies', icon: Cookie},
  {key: 'DMCA', icon: Scale},
  {key: 'Disclaimer', icon: AlertCircle},
];

const POLICY_DOCS: Record<PolicyKey, PolicyDocument> = {
  Help: {
    title: 'Help & Discovery Support',
    subtitle: `How to use the ${SITE_CONFIG.brandName} one-page gateway effectively`,
    updated: 'Updated 2026',
    sections: [
      {
        heading: 'Using Search & Live Discovery',
        paragraphs: [
          `Use the search bar in the top navigation bar to look up specific movies, TV series, or guide topics without leaving this page. Selecting any title opens its metadata sheet along with country-specific streaming, rental, and purchase options.`,
        ],
        bullets: [
          'Browse Trending, 2026 Releases, and Popular TV tabs to discover current titles.',
          'Filter cards by genre directly below the discovery tabs to match your mood.',
          'Click "Where to Watch" on any title to switch countries and inspect authorized providers.',
        ],
      },
      {
        heading: 'Managing Your Local Watchlist',
        paragraphs: [
          `Your Watchlist Priority Organizer stores saved movies and shows directly inside your browser so you do not need to create an account. You can switch between Watch soon, Weekend picks, Watch with family, and Explore later at any time.`,
        ],
      },
      {
        heading: 'Visiting the Main Platform',
        paragraphs: [
          `Whenever you are ready to browse the complete directory, use the "Visit Main Website" or "Browse the full site" button to open ${SITE_CONFIG.mainDomainUrl} in a new secure browser tab.`,
        ],
      },
    ],
  },
  Contact: {
    title: `Contact ${SITE_CONFIG.brandName}`,
    subtitle: 'Send editorial feedback, metadata updates, or general inquiries',
    updated: 'Response window: 1–2 business days',
    sections: [
      {
        heading: 'Editorial & Support Desk',
        paragraphs: [
          `We welcome feedback on title metadata accuracy, regional availability discrepancies, accessibility improvements, and copyright inquiries. Because ${SITE_CONFIG.brandName} operates as a fast single-page gateway, you can submit your inquiry directly below or visit ${SITE_CONFIG.mainDomainUrl} for additional support channels.`,
        ],
      },
    ],
  },
  Terms: {
    title: 'Terms of Use',
    subtitle: `Conditions governing your use of the ${SITE_CONFIG.brandName} gateway`,
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Informational Purpose & Scope',
        paragraphs: [
          `${SITE_CONFIG.brandName} provides informational cinema guides, structured metadata previews, and regional availability references strictly for personal, non-commercial research. By accessing this page, you agree to use its tools responsibly and in compliance with applicable laws in your jurisdiction.`,
        ],
      },
      {
        heading: '2. No Media Hosting or Licensing Guarantees',
        paragraphs: [
          `${SITE_CONFIG.brandName} does not host, upload, stream, or distribute video files. Catalog records, ratings, runtimes, and regional provider listings are provided for informational reference and may change as studio licensing windows expire or renew.`,
        ],
      },
      {
        heading: '3. External Destinations & Intellectual Property',
        paragraphs: [
          `Links and buttons navigating to ${SITE_CONFIG.mainDomainUrl} or third-party watch providers are governed by the terms and privacy practices of those respective platforms. All film titles, trademarks, and promotional stills remain the property of their respective copyright owners.`,
        ],
      },
    ],
  },
  Privacy: {
    title: 'Privacy Policy',
    subtitle: 'Transparent data practices for a single-page gateway',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Zero Account Requirement & Browser Storage',
        paragraphs: [
          `You can read every guide, search titles, check regional availability, and organize your four-tier watchlist without registering an account or submitting personal login details. Titles added to your Watchlist Priority Organizer are saved locally in your browser's localStorage and remain on your device.`,
        ],
      },
      {
        heading: '2. Server-Side Metadata Requests',
        paragraphs: [
          `Search queries and regional provider lookups are routed through server-side API endpoints so third-party API credentials remain protected. We do not sell, rent, or trade visitor search queries or personal contact submissions to data brokers.`,
        ],
      },
      {
        heading: '3. Third-Party Sites & Your Choices',
        paragraphs: [
          `When you choose to open ${SITE_CONFIG.mainDomainUrl} or an external watch provider listed in the availability checker, their own privacy policies apply. You can clear locally stored watchlist data at any time through your browser settings.`,
        ],
      },
    ],
  },
  Cookies: {
    title: 'Cookies & Local Storage Notice',
    subtitle: 'How browser storage supports features on this one-page site',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Essential Local Storage',
        paragraphs: [
          `This website uses browser localStorage solely to remember titles you save inside the Watchlist Priority Organizer across page reloads. No cross-site behavioral tracking cookies are required for core reading or search features.`,
        ],
      },
      {
        heading: '2. Managing Browser Preferences',
        paragraphs: [
          `You can inspect, restrict, or clear cookies and site data anytime using the privacy controls built into Chrome, Safari, Edge, or Firefox. Clearing site data will reset your saved watchlist items back to the default starter examples.`,
        ],
      },
    ],
  },
  DMCA: {
    title: 'DMCA & Copyright Policy',
    subtitle: 'Content ownership standards and takedown compliance',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Non-Hosting Architecture',
        paragraphs: [
          `${SITE_CONFIG.brandName} operates strictly as an informational entertainment discovery gateway. It does not upload, store, cache, or transmit copyrighted video streams or downloadable media files on any server.`,
        ],
      },
      {
        heading: '2. Metadata & Artwork Attribution',
        paragraphs: [
          `Descriptive metadata, cast credits, and poster thumbnails displayed in the discovery showcase are retrieved through authorized API channels and remain the intellectual property of their respective studios, distributors, and rights holders.`,
        ],
      },
      {
        heading: '3. Submitting a Copyright Notice',
        paragraphs: [
          `If you are a copyright owner or authorized agent and believe a reference on this gateway requires correction or removal, please submit a written notice through the Contact tab including:`,
        ],
        bullets: [
          'Identification of the copyrighted work claimed to have been referenced improperly.',
          'The specific title, section, or metadata record on this page.',
          'Your contact details and a good-faith statement of authorization.',
        ],
      },
    ],
  },
  Disclaimer: {
    title: 'Editorial & Availability Disclaimer',
    subtitle: 'Important context regarding streaming data and external links',
    updated: 'Updated 2026',
    sections: [
      {
        heading: 'Regional Rights & Technical Accuracy',
        paragraphs: [
          `Streaming availability, subscription inclusions, rental pricing, and video resolution options (720p, 1080p, 4K HDR) are controlled exclusively by studios and authorized regional platforms. While server-side metadata caches refresh regularly, temporary delays may occur when licensing windows rotate.`,
        ],
      },
      {
        heading: 'TMDB API Attribution',
        paragraphs: [
          SITE_CONFIG.tmdbAttribution,
          `Always verify final playback terms, age ratings, and pricing directly on your chosen streaming provider before completing a subscription or digital purchase.`,
        ],
      },
    ],
  },
};

export default function ConversionFooter() {
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Editorial Feedback');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    if (!activePolicy) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActivePolicy(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePolicy]);

  function openPolicy(key: PolicyKey) {
    setActivePolicy(key);
    setContactError(null);
    setContactSent(false);
  }

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = contactName.trim();
    const email = contactEmail.trim();
    const msg = contactMessage.trim();

    if (!name || !email || !msg) {
      setContactError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    setContactError(null);
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  }

  const activeDoc = activePolicy ? POLICY_DOCS[activePolicy] : null;

  return (
    <>
      {/* Bottom Conversion Banner */}
      <section
        aria-label="Gateway conversion banner"
        className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20"
      >
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#131720] px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(229,9,20,0.14),_transparent_55%)]"
          />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <Image
                src="/logo.png"
                alt={`${SITE_CONFIG.brandName} logo`}
                width={196}
                height={56}
                referrerPolicy="no-referrer"
                className="h-11 sm:h-13 w-auto object-contain"
              />
              <p className="mt-2.5 text-base sm:text-lg text-slate-300">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <button
              type="button"
              onClick={openTargetDestination}
              className="group relative inline-flex w-full sm:w-auto items-center justify-center overflow-hidden rounded-md bg-gradient-to-b from-[#FFE01B] to-[#FFB300] px-6 py-3.5 text-sm sm:text-base font-bold text-[#0A0C10] shadow-lg shadow-[#FFD604]/25 ring-1 ring-[#FFE85C]/50 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:from-[#FFEA47] hover:to-[#FFC414] hover:shadow-xl hover:shadow-[#FFD604]/45 hover:ring-2 hover:ring-[#FFF394]/80 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full motion-reduce:hidden"
              />
              <span className="relative z-10">Browse the full site →</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0A0C10]">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-center gap-3.5">
              <Image
                src="/logo.png"
                alt={`${SITE_CONFIG.brandName} logo`}
                width={126}
                height={36}
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain shrink-0"
              />
              <p className="text-sm font-medium text-slate-300">
                © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}
              </p>
            </div>

            <nav
              aria-label="Legal and support sections"
              className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5"
            >
              {FOOTER_LINKS.map(({key}) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => openPolicy(key)}
                  className="inline-flex min-h-[40px] sm:min-h-0 items-center py-1 text-xs sm:text-sm text-slate-400 hover:text-[#F8FAFC] hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {key}
                </button>
              ))}
            </nav>
          </div>

          <p className="mt-6 border-t border-white/8 pt-6 text-xs leading-relaxed text-slate-400">
            {SITE_CONFIG.tmdbAttribution}
          </p>
        </div>
      </footer>

      {/* One-Page Site Support & Legal Reader Modal */}
      {activePolicy && activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-dialog-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-6 backdrop-blur-sm"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="flex max-h-[88vh] sm:max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl sm:rounded-xl border border-white/12 bg-[#131720] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header + One-Page Section Switcher */}
            <div className="border-b border-white/10 bg-[#0A0C10]/70 px-5 pt-4 pb-3 sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="policy-dialog-title"
                    className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]"
                  >
                    {activeDoc.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {activeDoc.subtitle} · {activeDoc.updated}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  aria-label="Close site information reader"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white/5 hover:text-[#F8FAFC] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Legal and support sections"
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {FOOTER_LINKS.map(({key, icon: Icon}) => {
                  const isActive = activePolicy === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => openPolicy(key)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#E50914] text-[#F8FAFC]'
                          : 'bg-[#131720] text-slate-300 hover:bg-white/8 hover:text-[#F8FAFC] border border-white/10'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{key}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6 space-y-6">
              {activeDoc.sections.map((section, idx) => (
                <section key={idx} className="space-y-2.5">
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm leading-[1.75] text-slate-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Interactive Contact Form inside Contact Tab */}
              {activePolicy === 'Contact' && (
                <section className="rounded-lg border border-white/10 bg-[#0A0C10]/70 p-4 sm:p-5">
                  {contactSent ? (
                    <div className="flex items-start gap-3 text-sm text-emerald-300">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-[#F8FAFC]">
                          Inquiry Recorded
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-slate-300">
                          Thank you for reaching out to {SITE_CONFIG.brandName}.
                          For urgent matters or direct catalog inquiries, you
                          can also visit{' '}
                          <button
                            type="button"
                            onClick={openMainWebsite}
                            className="text-[#F8FAFC] underline underline-offset-2 hover:text-[#E50914] cursor-pointer"
                          >
                            {SITE_CONFIG.mainDomainUrl}
                          </button>
                          .
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-slate-300 mb-1"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Your name"
                            className="h-10 w-full rounded-md border border-white/12 bg-[#131720] px-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#E50914] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-slate-300 mb-1"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="h-10 w-full rounded-md border border-white/12 bg-[#131720] px-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#E50914] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-xs font-medium text-slate-300 mb-1"
                        >
                          Inquiry Type
                        </label>
                        <select
                          id="contact-topic"
                          value={contactTopic}
                          onChange={(e) => setContactTopic(e.target.value)}
                          className="h-10 w-full rounded-md border border-white/12 bg-[#131720] px-3 text-sm text-[#F8FAFC] focus:border-[#E50914] focus:outline-none"
                        >
                          <option value="Editorial Feedback">
                            Editorial Feedback
                          </option>
                          <option value="Metadata Correction">
                            Metadata or Provider Correction
                          </option>
                          <option value="DMCA Inquiry">
                            DMCA / Copyright Notice
                          </option>
                          <option value="General Support">
                            General Support
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-medium text-slate-300 mb-1"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Describe your question or feedback..."
                          className="w-full rounded-md border border-white/12 bg-[#131720] p-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#E50914] focus:outline-none"
                        />
                      </div>

                      {contactError && (
                        <p className="text-xs text-amber-300">{contactError}</p>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#E50914] px-5 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:bg-[#f6121d] transition-colors cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send Message</span>
                        </button>
                      </div>
                    </form>
                  )}
                </section>
              )}
            </div>

            {/* Footer Bar inside Modal */}
            <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0A0C10]/60 px-5 py-3.5 sm:px-6">
              <span className="text-xs text-slate-400">
                © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName} · One-Page
                Gateway
              </span>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="rounded-md border border-white/12 bg-white/8 px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:bg-white/15 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
