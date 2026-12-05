import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Heart, Sparkles } from 'lucide-react';
import { CLOSING_MESSAGE } from '../data/letterPages';

interface ClosingCoverProps {
  onReadAgain: () => void;
}

const KEEPSAKE_KEY = 'thangha_poovey_kept_close';

export function ClosingCover({ onReadAgain }: ClosingCoverProps) {
  const [keptClose, setKeptClose] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(KEEPSAKE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const handleKeepClose = async () => {
    setKeptClose(true);
    try {
      window.localStorage.setItem(KEEPSAKE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }

    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(
          `${CLOSING_MESSAGE.quote}\n\n— ${CLOSING_MESSAGE.signoff}`
        );
        setToastMsg('Kept close to your heart & copied to clipboard.');
        return;
      } catch {
        // Fallback below
      }
    }
    setToastMsg('Kept close to your heart.');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center px-5 pb-8 pt-20 sm:px-6"
    >
      {/* Center Glowing Golden Final Cover Message Card (layered over the closed 3D Spline Diary) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative w-full max-w-[330px] sm:max-w-[440px]"
      >
        {/* Warm Rose-Gold & Antique Gold Breathing Aura */}
        <motion.div
          animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.04, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-5 rounded-3xl bg-gradient-to-tr from-[#d4af37]/25 via-[#ffbdca]/20 to-[#f2ca50]/25 blur-2xl"
        />

        {/* Heirloom Leather Glowing Cover Panel */}
        <div className="leather-cover relative flex flex-col items-center rounded-r-2xl rounded-l-md border border-[#d4af37]/45 px-7 py-9 text-center sm:px-10 sm:py-12">
          {/* Spine Crease & Stitched Gold Frame */}
          <div className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent" />
          <div className="pointer-events-none absolute inset-3.5 rounded-r-xl rounded-l-sm border border-dashed border-[#d4af37]/30" />

          {/* Silk Bookmark Ribbon Peeking Bottom */}
          <div className="pointer-events-none absolute -bottom-5 right-12 h-7 w-5 rounded-b-sm bg-gradient-to-b from-[#eb9dae] to-[#6d3242] opacity-90 shadow-lg" />

          {/* Top Heart Ornament */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mb-6 flex items-center gap-3 opacity-85"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d4af37]/65" />
            <Heart className="h-4 w-4 fill-[#ffbdca] text-[#ffbdca]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d4af37]/65" />
          </motion.div>

          {/* Glowing Antique-Gold Message */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.85 }}
            className="font-headline text-lg leading-[1.7] tracking-wide text-[#f2ca50] gold-emboss sm:text-[1.45rem]"
          >
            “{CLOSING_MESSAGE.quote}”
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8 }}
            className="mt-6 font-headline italic text-base tracking-wide text-[#ffbdca] gold-emboss sm:text-xl"
          >
            {CLOSING_MESSAGE.signoff}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.7 }}
            className="mt-7 flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.28em] text-[#d4af37]/70"
          >
            <Sparkles className="h-3 w-3" />
            <span>Always &amp; Forever</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Action Panel (Responsive: Vertical on Mobile, Pill on Desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.7 }}
        className="pointer-events-auto mt-8 w-full max-w-[330px] sm:mt-9 sm:w-auto sm:max-w-none"
      >
        <div className="glass-hud flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:px-4 sm:py-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onReadAgain}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 px-5 py-2.5 font-label text-sm font-medium tracking-wide text-[#f2ca50] transition-colors hover:border-[#f2ca50] hover:bg-[#d4af37]/15"
          >
            <BookOpen className="h-4 w-4" />
            <span>Read Again</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleKeepClose}
            className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 font-label text-sm font-medium tracking-wide transition-all ${
              keptClose
                ? 'border-[#ffbdca]/65 bg-gradient-to-r from-[#d4af37]/30 to-[#eb9dae]/30 text-[#ffe088]'
                : 'border-[#ffbdca]/40 bg-gradient-to-r from-[#d4af37]/20 to-[#eb9dae]/20 text-[#eee0d8] hover:from-[#d4af37]/35 hover:to-[#eb9dae]/35'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${
                keptClose ? 'fill-[#ffbdca] text-[#ffbdca]' : 'text-[#ffbdca]'
              }`}
            />
            <span>{keptClose ? 'Kept Close ✓' : 'Keep This Note Close'}</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#d4af37]/45 bg-[#302824]/95 px-5 py-2 font-label text-xs tracking-wide text-[#f2ca50] shadow-xl backdrop-blur-md"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
