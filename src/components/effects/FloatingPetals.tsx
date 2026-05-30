'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingPetals() {
  const [petals, setPetals] = useState<{ id: number; x: number; size: number; dur: number; delay: number; drift: number }[]>([]);

  useEffect(() => {
    const count = window.innerWidth < 768 ? 10 : 16;
    setPetals(Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 5 + Math.random() * 7,
      dur: 11 + Math.random() * 7,
      delay: Math.random() * 14,
      drift: (Math.random() - 0.5) * 100,
    })));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[7] overflow-hidden">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-[50%_0_50%_0]"
          style={{ left: `${p.x}%`, width: p.size, height: p.size, background: 'radial-gradient(ellipse, rgba(200,162,255,0.6), transparent)' }}
          animate={{ y: ['-20px', '110vh'], x: [0, p.drift], rotate: [0, 600], opacity: [0, 0.5, 0.35, 0], scale: [0.8, 0.4] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  );
}
