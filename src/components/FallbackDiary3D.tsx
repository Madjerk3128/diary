import { motion } from 'motion/react';
import { CLOSING_MESSAGE, DIARY_PAGES } from '../data/letterPages';

export type DiaryStage = 'opening' | 'reading' | 'closing';

interface FallbackDiary3DProps {
  stage: DiaryStage;
  currentPage: number;
  onOpenDiary: () => void;
}

export function FallbackDiary3D({
  stage,
  currentPage,
  onOpenDiary,
}: FallbackDiary3DProps) {
  const isOpen = stage === 'reading';
  const isClosing = stage === 'closing';

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
      style={{ perspective: '1600px' }}
    >
      {/* Warm Desk Lamp & Candlelit Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 44%, rgba(212,175,55,0.16) 0%, rgba(104,61,15,0.12) 42%, rgba(19,13,9,0.96) 82%)',
        }}
      />

      {/* Wooden Study Table Surface */}
      <motion.div
        className="relative flex items-center justify-center"
        animate={{
          scale: isOpen ? 1.12 : isClosing ? 1.04 : 1,
          rotateX: isOpen ? 18 : 24,
          rotateZ: isOpen ? 0 : -4,
        }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Table Plane */}
        <div
          className="pointer-events-none absolute -inset-x-48 -inset-y-28 rounded-3xl opacity-75"
          style={{
            background:
              'radial-gradient(circle at 55% 35%, rgba(92,53,28,0.48) 0%, rgba(42,24,14,0.85) 55%, rgba(19,13,9,0.98) 90%)',
            transform: 'translateZ(-24px)',
          }}
        />

        {/* Dried Flowers Accent (Left) */}
        <div
          className="pointer-events-none absolute -left-24 bottom-6 hidden sm:flex flex-col items-center opacity-85"
          style={{ transform: 'rotate(-16deg) translateZ(-4px)' }}
        >
          <div className="flex gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full bg-[#ebd3ad] shadow-[0_0_8px_rgba(235,211,173,0.4)]" />
            <span className="h-3.5 w-3.5 -translate-y-1 rounded-full bg-[#e295a6] shadow-[0_0_8px_rgba(226,149,166,0.4)]" />
            <span className="h-3 w-3 rounded-full bg-[#e3b978] shadow-[0_0_8px_rgba(227,185,120,0.4)]" />
          </div>
          <div className="h-20 w-1 rounded-full bg-[#5a432c]" />
        </div>

        {/* Brass Fountain Pen (Right) */}
        <div
          className="pointer-events-none absolute -right-20 top-16 hidden sm:flex flex-col items-center opacity-90"
          style={{ transform: 'rotate(18deg) translateZ(2px)' }}
        >
          <div className="h-4 w-2 rounded-t-full bg-gradient-to-b from-[#ffe088] to-[#b88928]" />
          <div className="h-2 w-2.5 bg-[#d4af37]" />
          <div className="h-28 w-2.5 rounded-b-full bg-gradient-to-b from-[#2b180e] to-[#130d09] shadow-lg" />
        </div>

        {/* 3D Interactive Diary Body */}
        <motion.button
          type="button"
          onClick={() => {
            if (stage === 'opening') onOpenDiary();
          }}
          aria-label={stage === 'opening' ? 'Open Diary' : '3D Leather Diary'}
          whileHover={stage === 'opening' ? { scale: 1.025 } : undefined}
          whileTap={stage === 'opening' ? { scale: 0.985 } : undefined}
          className={`relative h-[340px] w-[250px] sm:h-[420px] sm:w-[310px] rounded-r-2xl rounded-l-md focus:outline-none ${
            stage === 'opening' ? 'cursor-pointer' : 'cursor-default'
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Rose-Gold & Antique Gold Closing Aura */}
          {isClosing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-[#d4af37]/30 via-[#e295a6]/25 to-[#f2ca50]/30 blur-2xl"
            />
          )}

          {/* Cream Pages Stack & Gold Edges */}
          <div
            className="parchment-sheet absolute inset-y-2 left-2 right-1 rounded-r-xl shadow-[inset_0_0_18px_rgba(138,102,54,0.25),6px_6px_0_#d4af37,10px_10px_28px_rgba(0,0,0,0.75)]"
            style={{ transform: 'translateZ(2px)' }}
          >
            {/* Base Page 5 Ink Preview */}
            <div className="pointer-events-none flex h-full flex-col justify-between p-4 text-left sm:p-6">
              <span className="font-label text-[8px] uppercase tracking-[0.2em] text-[#6d4726]">
                {DIARY_PAGES[4].badge}
              </span>
              <p className="font-body text-[9px] leading-relaxed text-[#2b1d14]/85 sm:text-[10px]">
                {DIARY_PAGES[4].paragraphs.map((p) => p.lines.join(' ')).join(' ')}
              </p>
              <span className="font-headline text-[9px] italic text-[#6d4726]">V.</span>
            </div>

            {/* Turning Cream Page Sheets with Engraved Ink */}
            {Array.from({ length: 4 }, (_, idx) => {
              const turned = isOpen && currentPage > idx;
              const pageData = DIARY_PAGES[idx];
              return (
                <motion.div
                  key={idx}
                  className="parchment-sheet absolute inset-1 rounded-r-lg border-r-2 border-[#d4af37]/70 p-4 text-left shadow-sm sm:p-5"
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                  }}
                  animate={{
                    rotateY: turned ? -162 + idx * 2 : 0,
                  }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex h-full flex-col justify-between">
                    <span className="font-label text-[8px] uppercase tracking-[0.2em] text-[#6d4726]">
                      {pageData.badge}
                    </span>
                    <div className="my-auto space-y-1.5">
                      <p className="font-headline text-[11px] italic text-[#2b1d14] sm:text-xs">
                        {pageData.heading}
                      </p>
                      <p className="font-body text-[9px] leading-relaxed text-[#2b1d14]/80 sm:text-[10px]">
                        {pageData.paragraphs[0]?.lines.join(' ')}
                      </p>
                    </div>
                    <span className="font-headline text-[9px] italic text-[#6d4726]">
                      {pageData.roman}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Silk Bookmark Ribbon */}
          <div className="pointer-events-none absolute -bottom-7 right-10 h-10 w-4 rounded-b-sm bg-gradient-to-b from-[#9e2b42] to-[#5e1524] shadow-md" />

          {/* Front Dark-Brown Leather Cover */}
          <motion.div
            className="leather-cover absolute inset-0 flex flex-col items-center justify-between rounded-r-2xl rounded-l-md border border-[#d4af37]/40 p-6 sm:p-8"
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
            }}
            animate={{
              rotateY: isOpen ? -166 : 0,
            }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Spine Crease */}
            <div className="pointer-events-none absolute inset-y-0 left-3 w-px bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent" />
            <div className="pointer-events-none absolute inset-3 rounded-r-xl rounded-l-sm border border-[#d4af37]/40" />

            <span className="font-label text-[10px] uppercase tracking-[0.26em] text-[#d4af37]/75">
              A Quiet Note
            </span>

            {isClosing ? (
              <div className="my-auto space-y-3 px-2 text-center">
                <p className="font-headline text-sm sm:text-base leading-relaxed text-[#ffe088] gold-emboss">
                  “{CLOSING_MESSAGE.quote}”
                </p>
                <p className="font-headline italic text-xs sm:text-sm text-[#ffbdca]">
                  {CLOSING_MESSAGE.signoff}
                </p>
              </div>
            ) : (
              <div className="my-auto space-y-2 text-center">
                <h2 className="font-headline text-xl sm:text-2xl font-semibold leading-snug text-[#f2ca50] gold-emboss">
                  For My
                  <br />
                  Thangha Poovey
                </h2>
                <div className="mx-auto my-2 h-px w-16 bg-[#d4af37]/50" />
                <p className="font-body italic text-xs text-[#e6b89c]">
                  From Your Annan
                </p>
              </div>
            )}

            <span className="font-label text-[9px] uppercase tracking-[0.26em] text-[#d0c5af]/60">
              {isClosing ? 'Always & Forever' : 'Heirloom Edition'}
            </span>
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  );
}
