'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ButterflyData {
  id: number;
  startY: number;
  duration: number;
  delay: number;
  flapSpeed: number;
  size: number;
  opacity: number;
  layer: 'fg' | 'mid' | 'bg';
}

export default function Butterflies() {
  const [butterflies, setButterflies] = useState<ButterflyData[]>([]);

  useEffect(() => {
    const count = window.innerWidth < 768 ? 4 : 6;
    const data: ButterflyData[] = Array.from({ length: count }, (_, i) => {
      const layer = i < 2 ? 'fg' : i >= count - 2 ? 'bg' : 'mid';
      return {
        id: i,
        startY: 10 + Math.random() * 65,
        duration: 22 + Math.random() * 14,
        delay: Math.random() * 18,
        flapSpeed: 0.35 + Math.random() * 0.2,
        size: layer === 'fg' ? 34 : layer === 'bg' ? 18 : 26,
        opacity: layer === 'fg' ? 0.85 : layer === 'bg' ? 0.3 : 0.6,
        layer,
      };
    });
    setButterflies(data);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {butterflies.map((b) => (
        <motion.div
          key={b.id}
          className="absolute"
          style={{
            width: b.size,
            height: b.size,
            top: `${b.startY}vh`,
            filter: b.layer === 'bg' ? 'blur(1px)' : 'none',
            zIndex: b.layer === 'fg' ? 15 : b.layer === 'bg' ? 3 : 10,
          }}
          animate={{
            x: ['-60px', '25vw', '55vw', '82vw', '110vw'],
            y: [`${b.startY}vh`, `${b.startY - 7}vh`, `${b.startY + 4}vh`, `${b.startY - 9}vh`, `${b.startY - 2}vh`],
            rotate: [4, 1, -3, 5, 2],
            opacity: [0, b.opacity, b.opacity, b.opacity, 0],
          }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: 'linear' }}
        >
          <motion.div
            className="absolute left-0 top-1/2 -translate-y-1/2 rounded-[50%_50%_50%_0] origin-right"
            style={{
              width: b.size * 0.44,
              height: b.size * 0.62,
              background: 'radial-gradient(ellipse, #C8A2FF, #E2D4FF)',
              boxShadow: '0 0 8px rgba(200,162,255,0.4)',
            }}
            animate={{ rotateY: [0, 55, 0] }}
            transition={{ duration: b.flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-[50%_50%_50%_0] origin-left scale-x-[-1]"
            style={{
              width: b.size * 0.44,
              height: b.size * 0.62,
              background: 'radial-gradient(ellipse, #C8A2FF, #E2D4FF)',
              boxShadow: '0 0 8px rgba(200,162,255,0.4)',
            }}
            animate={{ rotateY: [0, 55, 0] }}
            transition={{ duration: b.flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      ))}
    </div>
  );
}
