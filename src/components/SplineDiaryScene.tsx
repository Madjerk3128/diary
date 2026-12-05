import { useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';
import type { Application, SPEObject, SplineEvent } from '@splinetool/runtime';
import { motion, AnimatePresence } from 'motion/react';
import { FallbackDiary3D, type DiaryStage } from './FallbackDiary3D';

export const SPLINE_SCENE_URL =
  'https://prod.spline.design/EErO38LkRdHEHIMb/scene.splinecode';

interface SplineDiarySceneProps {
  stage: DiaryStage;
  currentPage: number;
  forceFallback?: boolean;
  onOpenDiary: () => void;
  onSceneModeChange?: (mode: 'spline' | 'fallback') => void;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

const DEG_TO_RAD = Math.PI / 180;

export function SplineDiaryScene({
  stage,
  currentPage,
  forceFallback = false,
  onOpenDiary,
  onSceneModeChange,
}: SplineDiarySceneProps) {
  const splineRef = useRef<Application | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const targetRef = useRef<{
    coverDeg: number;
    pagesDeg: [number, number, number, number];
    zoom: number;
    glow: boolean;
  }>({
    coverDeg: 0,
    pagesDeg: [0, 0, 0, 0],
    zoom: 1,
    glow: false,
  });

  const [webglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const useFallback = forceFallback || !webglAvailable || splineFailed;

  useEffect(() => {
    onSceneModeChange?.(useFallback ? 'fallback' : 'spline');
  }, [useFallback, onSceneModeChange]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fallback timeout if Spline fails to resolve on slow/offline connections
  useEffect(() => {
    if (useFallback || splineLoaded) return;
    const timer = window.setTimeout(() => {
      if (!splineLoaded) {
        setSplineFailed(true);
      }
    }, 15000);
    return () => window.clearTimeout(timer);
  }, [useFallback, splineLoaded]);

  // Keep target 3D state synchronized with diary stage, page, and viewport size
  useEffect(() => {
    const isReading = stage === 'reading';
    const isClosing = stage === 'closing';

    const coverDeg = isReading ? 171 : 0;
    const pagesDeg: [number, number, number, number] = [
      isReading && currentPage >= 1 ? 168 : 0,
      isReading && currentPage >= 2 ? 166 : 0,
      isReading && currentPage >= 3 ? 164 : 0,
      isReading && currentPage >= 4 ? 162 : 0,
    ];

    let zoom = isMobile ? 0.72 : 1.0;
    if (isReading) zoom = isMobile ? 0.96 : 1.32;
    if (isClosing) zoom = isMobile ? 0.84 : 1.15;

    targetRef.current = {
      coverDeg,
      pagesDeg,
      zoom,
      glow: isClosing,
    };

    const app = splineRef.current;
    if (!app) return;

    try {
      app.setZoom(zoom);
    } catch {
      // Safe guard if zoom is unavailable before render
    }

    const aura = app.findObjectByName('ClosingAuraLight') as
      | (SPEObject & { intensity?: number })
      | undefined;
    if (aura && typeof aura.intensity === 'number') {
      aura.intensity = isClosing ? 4.2 : 0.4;
    }

    // Smoothly interpolate cover and turning page pivots
    const coverPivot = app.findObjectByName('FrontCoverPivot');
    const pagePivots = [1, 2, 3, 4].map((n) =>
      app.findObjectByName(`Page${n}Pivot`)
    );

    let currentZoom = zoom;
    const tick = () => {
      let needsMore = false;
      const t = targetRef.current;

      if (coverPivot) {
        const targetRad = t.coverDeg * DEG_TO_RAD;
        const diff = targetRad - coverPivot.rotation.z;
        if (Math.abs(diff) > 0.002) {
          coverPivot.rotation.z += diff * 0.095;
          needsMore = true;
        } else {
          coverPivot.rotation.z = targetRad;
        }
      }

      pagePivots.forEach((pivot, i) => {
        if (!pivot) return;
        const targetRad = t.pagesDeg[i] * DEG_TO_RAD;
        const diff = targetRad - pivot.rotation.z;
        if (Math.abs(diff) > 0.002) {
          pivot.rotation.z += diff * (0.11 - i * 0.008);
          needsMore = true;
        } else {
          pivot.rotation.z = targetRad;
        }
      });

      const zoomDiff = t.zoom - currentZoom;
      if (Math.abs(zoomDiff) > 0.002) {
        currentZoom += zoomDiff * 0.08;
        try {
          app.setZoom(currentZoom);
        } catch {
          // ignore
        }
        needsMore = true;
      }

      if (needsMore) {
        animFrameRef.current = window.requestAnimationFrame(tick);
      } else {
        animFrameRef.current = null;
      }
    };

    if (animFrameRef.current) {
      window.cancelAnimationFrame(animFrameRef.current);
    }
    animFrameRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (animFrameRef.current) {
        window.cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
    };
  }, [stage, currentPage, isMobile, splineLoaded]);

  const handleLoad = (app: Application) => {
    splineRef.current = app;
    setSplineLoaded(true);
    try {
      app.setZoom(isMobile ? 0.72 : 1.0);
    } catch {
      // ignore
    }
  };

  const handleSplineMouseDown = (e: SplineEvent) => {
    if (stage !== 'opening') return;
    const name = e.target?.name ?? '';
    if (
      name.includes('Diary') ||
      name.includes('Cover') ||
      name.includes('Page') ||
      name.includes('Gold') ||
      name.includes('Ribbon') ||
      name === ''
    ) {
      onOpenDiary();
    }
  };

  if (useFallback) {
    return (
      <FallbackDiary3D
        stage={stage}
        currentPage={currentPage}
        onOpenDiary={onOpenDiary}
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#140e0a]">
      {/* Warm Candlelit Desk Lamp Halo Behind 3D Canvas */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            stage === 'closing'
              ? 'radial-gradient(circle at 50% 45%, rgba(242,202,80,0.22) 0%, rgba(226,149,166,0.1) 35%, rgba(20,14,10,0.85) 75%)'
              : 'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.14) 0%, rgba(20,14,10,0.4) 65%, rgba(19,13,9,0.92) 100%)',
        }}
      />

      {/* Loading Shimmer Until Spline 3D Scene Initializes */}
      <AnimatePresence>
        {!splineLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#140e0a]/95 px-6 text-center"
          >
            <div className="mb-4 h-12 w-12 animate-spin rounded-full border-2 border-[#d4af37]/25 border-t-[#f2ca50]" />
            <p className="font-headline text-lg tracking-wide text-[#f2ca50]">
              Opening your study desk…
            </p>
            <p className="mt-1.5 font-label text-xs text-[#d0c5af]/70">
              Loading 3D Spline diary scene
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Real Exported Spline 3D Scene */}
      <div
        className="relative z-10 h-full w-full"
        onClick={() => {
          if (stage === 'opening') onOpenDiary();
        }}
      >
        <Spline
          scene={SPLINE_SCENE_URL}
          onLoad={handleLoad}
          onError={() => setSplineFailed(true)}
          onSplineMouseDown={handleSplineMouseDown}
        />
      </div>
    </div>
  );
}
