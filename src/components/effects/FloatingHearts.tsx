'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<{ id: number; x: number; dur: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    setHearts(Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      dur: 14 + Math.random() * 8,
      delay: Math.random() * 20,
      size: 10 + Math.random() * 8,
    })));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[6] overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-lilac/30"
          style={{ left: `${h.x}%`, fontSize: h.size }}
          animate={{ y: ['110vh', '-20px'], opacity: [0, 0.4, 0.3, 0], scale: [0.8, 1.1, 0.9] }}
          transition={{ duration: h.dur, delay: h.delay, repeat: Infinity, ease: 'linear' }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}
