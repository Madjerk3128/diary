import { motion } from 'motion/react';
import { BookOpen, Sparkles } from 'lucide-react';

interface OpeningOverlayProps {
  onOpenDiary: () => void;
}

export function OpeningOverlay({ onOpenDiary }: OpeningOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between px-5 pb-7 pt-24 sm:px-8 sm:pb-10"
    >
      {/* Subtle Top Dedication Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#18120e]/60 px-4 py-1.5 backdrop-blur-md"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#f2ca50]" />
        <span className="font-label text-[11px] tracking-[0.18em] uppercase text-[#d0c5af]">
          For My Thangha Poovey
        </span>
      </motion.div>

      {/* Stitch Bottom Invitation Pill (Desktop & Mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.45, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mx-auto w-full max-w-[360px] sm:w-auto sm:max-w-none"
      >
        <div className="glass-hud flex flex-col items-center gap-3.5 rounded-2xl px-5 py-4 sm:flex-row sm:gap-5 sm:rounded-full sm:py-2.5 sm:pl-6 sm:pr-3">
          <p className="font-body italic text-xs sm:text-[15px] tracking-wide text-[#d0c5af]">
            Click the diary to open
          </p>
          <motion.button
            type="button"
            onClick={onOpenDiary}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d4af37] px-6 py-3 font-label text-xs font-semibold tracking-wide text-[#241a00] shadow-[0_0_24px_rgba(212,175,55,0.3)] transition-colors hover:bg-[#f2ca50] sm:w-auto sm:rounded-full sm:py-2.5 sm:text-sm"
          >
            <BookOpen className="h-4 w-4" />
            <span>Open Diary</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
