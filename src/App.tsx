import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX, Box } from 'lucide-react';
import { SplineDiaryScene } from './components/SplineDiaryScene';
import { OpeningOverlay } from './components/OpeningOverlay';
import { LetterSpread } from './components/LetterSpread';
import { ClosingCover } from './components/ClosingCover';
import { FloatingDust } from './components/FloatingDust';
import { type DiaryStage } from './components/FallbackDiary3D';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const [stage, setStage] = useState<DiaryStage>('opening');
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [forceFallback, setForceFallback] = useState<boolean>(false);
  const [sceneMode, setSceneMode] = useState<'spline' | 'fallback'>('spline');

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        ambientAudio.startAmbient();
      } else {
        ambientAudio.stopAmbient();
      }
      return next;
    });
  };

  const handleOpenDiary = () => {
    if (soundEnabled) ambientAudio.playPageTurn();
    setCurrentPage(0);
    setStage('reading');
  };

  const handleSelectPage = (pageIndex: number) => {
    if (pageIndex < 0 || pageIndex > 4) return;
    if (soundEnabled) ambientAudio.playPageTurn();
    setCurrentPage(pageIndex);
  };

  const handleCloseDiary = () => {
    if (soundEnabled) ambientAudio.playPageTurn();
    setStage('closing');
  };

  const handleReadAgain = () => {
    if (soundEnabled) ambientAudio.playPageTurn();
    setCurrentPage(0);
    setStage('reading');
  };

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#130d09] text-[#eee0d8]">
      {/* Real Interactive 3D Spline Scene (with Automatic WebGL Fallback) */}
      <div className="absolute inset-0 z-0">
        <SplineDiaryScene
          stage={stage}
          currentPage={currentPage}
          forceFallback={forceFallback}
          onOpenDiary={handleOpenDiary}
          onSceneModeChange={setSceneMode}
        />
      </div>

      {/* Motion Floating Golden Dust Motes */}
      <FloatingDust count={stage === 'closing' ? 28 : 16} warm={stage === 'closing'} />

      {/* Shared Stitch Transparent Top Navigation Bar */}
      <header className="fixed left-0 top-0 z-50 w-full bg-transparent">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setStage('opening')}
            className="text-left font-headline text-lg font-semibold tracking-wide text-[#f2ca50] transition-colors hover:text-[#ffe088] sm:text-xl"
          >
            {stage === 'opening' ? (
              <>
                <span className="hidden sm:inline">A Quiet Note — From Your Annan</span>
                <span className="sm:hidden">For My Thangha Poovey</span>
              </>
            ) : (
              'For My Thangha Poovey'
            )}
          </motion.button>

          <div className="flex items-center gap-2.5">
            {/* Optional Lite/3D Mode Toggle for Mobile/Performance */}
            <button
              type="button"
              onClick={() => setForceFallback((prev) => !prev)}
              title={
                sceneMode === 'spline'
                  ? 'Switch to Lite 3D Fallback'
                  : 'Switch to Full Spline 3D Scene'
              }
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#d4af37]/25 bg-[#251e1a]/60 px-3 py-1.5 font-label text-[11px] tracking-wide text-[#d0c5af] backdrop-blur-md transition-colors hover:border-[#d4af37]/60 hover:text-[#f2ca50]"
            >
              <Box className="h-3.5 w-3.5 text-[#d4af37]" />
              <span>{sceneMode === 'spline' ? 'Spline 3D' : 'Lite 3D'}</span>
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label="Toggle ambient sound"
              className="flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#251e1a]/65 px-3 py-2 text-[#d0c5af] backdrop-blur-md transition-colors hover:border-[#d4af37]/60 hover:text-[#f2ca50] sm:px-4"
            >
              {soundEnabled ? (
                <Volume2 className="h-[18px] w-[18px] text-[#f2ca50]" />
              ) : (
                <VolumeX className="h-[18px] w-[18px]" />
              )}
              <span className="hidden font-label text-xs font-medium tracking-wider sm:inline">
                {soundEnabled ? 'Ambient' : 'Muted'}
              </span>
            </motion.button>
          </div>
        </nav>
      </header>

      {/* Stage Overlays Driven by Motion AnimatePresence */}
      <AnimatePresence mode="wait">
        {stage === 'opening' && (
          <OpeningOverlay key="opening" onOpenDiary={handleOpenDiary} />
        )}
        {stage === 'reading' && (
          <LetterSpread
            key="reading"
            currentPage={currentPage}
            onSelectPage={handleSelectPage}
            onCloseDiary={handleCloseDiary}
          />
        )}
        {stage === 'closing' && (
          <ClosingCover key="closing" onReadAgain={handleReadAgain} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
