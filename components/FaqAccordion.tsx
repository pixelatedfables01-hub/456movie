'use client';

import {ChevronDown} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {FAQ_ITEMS} from '@/lib/site-config';

export default function FaqAccordion() {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    FAQ_ITEMS.map((item) => item.id),
  );

  function toggleItem(id: string) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20"
    >
      <div className="border-t border-white/10 pt-14 sm:pt-16">
        <div className="max-w-[74ch]">
          <h2
            id="faq-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Clear answers about metadata discovery, regional licensing rules,
            and playback quality standards.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#131720] transition-colors hover:border-white/20"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 sm:py-5 text-left cursor-pointer min-h-[48px]"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E50914]' : ''
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{opacity: 0}}
                      animate={{opacity: 1}}
                      exit={{opacity: 0}}
                      transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                      className="border-t border-white/8 px-6 py-4 sm:py-5"
                    >
                      <p className="text-sm sm:text-base leading-[1.8] text-slate-300">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
