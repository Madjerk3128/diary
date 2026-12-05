import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Eye, BookLock } from 'lucide-react';
import { DIARY_PAGES } from '../data/letterPages';
import pressedFlowerImg from '../assets/pressed-flower.png';

interface LetterSpreadProps {
  currentPage: number;
  onSelectPage: (index: number) => void;
  onCloseDiary: () => void;
}

const paragraphListVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const paragraphItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function LetterSpread({
  currentPage,
  onSelectPage,
  onCloseDiary,
}: LetterSpreadProps) {
  const [peek3D, setPeek3D] = useState(false);
  const page = DIARY_PAGES[currentPage] ?? DIARY_PAGES[0];
  const isFirst = currentPage === 0;
  const isLast = currentPage === DIARY_PAGES.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between"
    >
      {/* Main Centered Open Diary Experience (Camera-like Zoom Transition) */}
      <div className="flex flex-1 items-center justify-center px-4 pb-24 pt-20 sm:px-8 md:px-12 md:pb-28 md:pt-24">
        <AnimatePresence mode="wait">
          {!peek3D ? (
            <motion.div
              key="spread-card"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto w-full max-w-[390px] md:max-w-5xl"
            >
              {/* Mobile Compact Leather Ledge Peek (from Stitch Mobile Design) */}
              <div className="mx-auto w-[92%] md:hidden">
                <div className="leather-ledge flex h-4 items-center justify-center rounded-t-xl border-x border-t border-[#d4af37]/40">
                  <div className="h-[2px] w-16 rounded-full bg-[#d4af37]/50" />
                </div>
                <div className="mx-2 h-1.5 border-x border-[#4d4635]/40 bg-[#302824] opacity-80" />
              </div>

              {/* Book Frame */}
              <div className="gilded-book-frame relative rounded-xl bg-[#130d09]/95 p-1.5 md:rounded-lg md:p-2">
                <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-[#d4af37]/40 md:grid-cols-2">
                  {/* DESKTOP LEFT PAGE: Pressed Flower, Chapter Marker & Margin Notes */}
                  <section className="parchment-sheet relative hidden min-h-[540px] flex-col justify-between border-r border-[#4d4635]/20 p-10 md:flex lg:p-12">
                    <div className="spine-shadow-left pointer-events-none absolute inset-0" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-label text-[11px] font-medium uppercase tracking-[0.22em] sepia-ink-muted">
                        {page.badge}
                      </span>
                      <span className="h-px w-10 bg-[#d4af37]/45" />
                    </div>

                    {/* Stitch Botanical Illustration */}
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative z-10 my-auto flex flex-col items-center justify-center py-4"
                    >
                      <div className="flex aspect-[3/4] w-56 items-center justify-center overflow-hidden rounded lg:w-64">
                        <img
                          src={pressedFlowerImg}
                          alt="Delicate pressed dried flower illustration"
                          className="h-full w-full object-contain opacity-95 mix-blend-multiply"
                        />
                      </div>
                    </motion.div>

                    <div className="relative z-10 flex items-end justify-between gap-4 border-t border-[#d4af37]/25 pt-4">
                      <p className="max-w-[260px] font-body italic text-sm leading-relaxed sepia-ink-muted">
                        {page.marginNote}
                      </p>
                      <span className="font-headline italic text-sm font-semibold sepia-ink-muted">
                        {page.roman}
                      </span>
                    </div>
                  </section>

                  {/* RIGHT PAGE (DESKTOP) / SINGLE PARCHMENT CARD (MOBILE) */}
                  <section className="parchment-sheet relative flex max-h-[62dvh] min-h-[440px] flex-col justify-between overflow-hidden p-6 sm:p-8 md:max-h-[600px] md:min-h-[540px] md:p-12 lg:p-14">
                    <div className="spine-shadow-right pointer-events-none absolute inset-0 hidden md:block" />

                    {/* Mobile Delicate Inner Gold Border + Pressed Flower Corner Accent */}
                    <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#d4af37]/30 md:hidden" />
                    <div className="pointer-events-none absolute -right-3 -top-2 h-28 w-24 select-none opacity-85 mix-blend-multiply md:hidden">
                      <img
                        src={pressedFlowerImg}
                        alt=""
                        className="h-full w-full rotate-6 object-contain"
                      />
                    </div>

                    {/* Top Ornament / Chapter */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] sepia-ink-muted md:hidden">
                        {page.badge}
                      </span>
                      <span className="ml-auto hidden font-headline italic text-xs tracking-widest sepia-ink-muted md:inline">
                        {page.subtitle}
                      </span>
                    </div>

                    {/* Scrollable Letter Content with Motion Page Turn & Scroll-Triggered Reveals */}
                    <div className="parchment-scroll relative z-10 my-auto max-h-[42dvh] overflow-y-auto pr-1 py-4 md:max-h-[400px] md:py-6">
                      <AnimatePresence mode="wait">
                        <motion.article
                          key={page.pageNumber}
                          initial={{ opacity: 0, x: 22, rotateY: -6 }}
                          animate={{ opacity: 1, x: 0, rotateY: 0 }}
                          exit={{ opacity: 0, x: -22, rotateY: 6 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="space-y-5"
                        >
                          <h1 className="font-headline italic text-2xl leading-snug tracking-tight sepia-ink md:text-3xl">
                            {page.heading}
                          </h1>

                          <motion.div
                            variants={paragraphListVariants}
                            initial="hidden"
                            animate="visible"
                            className="space-y-4"
                          >
                            {page.paragraphs.map((para, pIdx) => (
                              <motion.p
                                key={pIdx}
                                variants={paragraphItemVariants}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className={`font-body text-[15.5px] leading-[1.85] sepia-ink md:text-[17.5px] ${
                                  para.italic ? 'italic text-[#5c3e2c]' : ''
                                }`}
                              >
                                {para.lines.map((line, lIdx) => (
                                  <span
                                    key={lIdx}
                                    className={
                                      para.emphasis ? 'rose-gold-highlight font-medium' : ''
                                    }
                                  >
                                    {line}
                                    {lIdx < para.lines.length - 1 && <br />}
                                  </span>
                                ))}
                              </motion.p>
                            ))}
                          </motion.div>
                        </motion.article>
                      </AnimatePresence>
                    </div>

                    {/* Bottom Page Signifier */}
                    <div className="relative z-10 flex items-center justify-between border-t border-[#d4af37]/20 pt-3.5">
                      <span className="hidden h-px w-10 bg-[#d4af37]/35 md:inline-block" />
                      <span className="font-label text-[11px] uppercase tracking-[0.18em] sepia-ink-muted">
                        {page.footerPrompt}
                      </span>
                      <span className="font-headline text-sm font-semibold sepia-ink-muted md:hidden">
                        {page.roman}
                      </span>
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="peek-3d-banner"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="pointer-events-auto self-start rounded-full border border-[#d4af37]/30 bg-[#18120e]/75 px-5 py-2 text-center backdrop-blur-md"
            >
              <span className="font-label text-xs tracking-wide text-[#ffe088]">
                Inspecting 3D Spline Diary — Drag to orbit, or click “Return to Letter”
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Bottom Glassmorphic Navigation Bar (Stitch Desktop & Mobile) */}
      <footer className="pointer-events-none fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 md:bottom-6">
        <div className="glass-hud pointer-events-auto flex items-center justify-between gap-2 rounded-full px-3 py-2 sm:gap-3 md:px-6 md:py-2.5">
          {/* Previous Page */}
          <motion.button
            type="button"
            disabled={isFirst}
            whileTap={!isFirst ? { scale: 0.94 } : undefined}
            onClick={() => onSelectPage(currentPage - 1)}
            className={`flex items-center gap-1.5 rounded-full px-2 py-1.5 font-label text-xs md:text-sm transition-colors ${
              isFirst
                ? 'cursor-not-allowed text-[#d0c5af]/35'
                : 'text-[#d0c5af] hover:text-[#f2ca50]'
            }`}
            aria-label="Previous Page"
          >
            <ChevronLeft className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">Previous Page</span>
          </motion.button>

          {/* Page Indicator Dots (1–5) */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Diary pages">
            {DIARY_PAGES.map((p, idx) => {
              const active = idx === currentPage;
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => onSelectPage(idx)}
                  aria-label={`Page ${p.pageNumber}`}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full transition-all duration-300 ${
                    active
                      ? 'h-2.5 w-2.5 bg-[#f2ca50] shadow-[0_0_8px_rgba(242,202,80,0.65)]'
                      : 'h-1.5 w-1.5 bg-[#d0c5af]/35 hover:bg-[#f2ca50]/65'
                  }`}
                />
              );
            })}
          </div>

          {/* Right Controls: 3D View Toggle + Next Page / Close Diary */}
          <div className="flex items-center gap-2 md:gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setPeek3D((v) => !v)}
              aria-pressed={peek3D}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-label text-[11px] font-medium transition-colors md:text-xs ${
                peek3D
                  ? 'border-[#f2ca50] bg-[#d4af37]/20 text-[#f2ca50]'
                  : 'border-[#d4af37]/25 bg-[#251e1a]/70 text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{peek3D ? 'Return to Letter' : '3D View'}</span>
            </motion.button>

            {isLast ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={onCloseDiary}
                className="flex items-center gap-1.5 rounded-full bg-[#d4af37] px-3.5 py-1.5 font-label text-xs font-semibold text-[#241a00] shadow-md transition-colors hover:bg-[#f2ca50] md:text-sm"
              >
                <BookLock className="h-3.5 w-3.5" />
                <span>Close Diary</span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectPage(currentPage + 1)}
                className="flex items-center gap-1 rounded-full bg-[#d4af37] px-3 py-1.5 font-label text-xs font-semibold text-[#241a00] shadow-md transition-colors hover:bg-[#f2ca50] md:px-4 md:text-sm"
                aria-label="Next Page"
              >
                <span className="hidden sm:inline">Next Page</span>
                <ChevronRight className="h-[18px] w-[18px]" />
              </motion.button>
            )}
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
