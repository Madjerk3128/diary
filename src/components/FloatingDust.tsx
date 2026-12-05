import { useMemo } from 'react';
import { motion } from 'motion/react';

interface FloatingDustProps {
  count?: number;
  warm?: boolean;
}

export function FloatingDust({ count = 20, warm = false }: FloatingDustProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size: 1.8 + ((i * 7) % 3),
        left: `${(i * 37 + 11) % 96}%`,
        top: `${(i * 53 + 17) % 92}%`,
        duration: 6 + (i % 5) * 1.4,
        delay: (i % 6) * 0.65,
        driftX: ((i % 2 === 0 ? 1 : -1) * (10 + (i % 14))),
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute rounded-full ${
            warm ? 'bg-[#ffe088]/70 shadow-[0_0_8px_rgba(242,202,80,0.45)]' : 'bg-[#f2ca50]/45'
          }`}
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
          }}
          animate={{
            y: [0, -34, -12, 0],
            x: [0, p.driftX, p.driftX * 0.4, 0],
            opacity: [0.18, 0.72, 0.45, 0.18],
            scale: [0.85, 1.18, 0.95, 0.85],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
