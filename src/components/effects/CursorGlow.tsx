'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ('ontouchstart' in window) return;
    const onMove = (e: MouseEvent) => { setPos({ x: e.clientX, y: e.clientY }); setVisible(true); };
    const onLeave = () => setVisible(false);
    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => { window.removeEventListener('mousemove', onMove); document.removeEventListener('mouseleave', onLeave); };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-[100] rounded-full"
      style={{ width: 280, height: 280, background: 'radial-gradient(circle, rgba(200,162,255,0.05) 0%, transparent 70%)' }}
      animate={{ x: pos.x - 140, y: pos.y - 140 }}
      transition={{ type: 'spring', damping: 30, stiffness: 200 }}
    />
  );
}
