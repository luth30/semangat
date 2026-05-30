'use client';

import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated flower */}
      <motion.div
        className="relative w-20 h-20 mb-8"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <motion.div
            key={angle}
            className="absolute top-1/2 left-1/2 w-4 h-6 rounded-full"
            style={{
              background: 'linear-gradient(to top, #C8A2FF, #E2D4FF)',
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-16px)`,
              boxShadow: '0 0 8px rgba(200,162,255,0.4)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: angle / 600, duration: 0.6 }}
          />
        ))}
        <motion.div
          className="absolute top-1/2 left-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: 'radial-gradient(circle, #F7D6E6, #D6B8FF)',
            boxShadow: '0 0 12px rgba(247,214,230,0.5)',
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        />
      </motion.div>

      {/* Butterfly */}
      <motion.div
        className="flex items-center gap-0 mb-6"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          className="w-3 h-5 rounded-[50%_50%_50%_0] origin-right"
          style={{ background: 'radial-gradient(ellipse, #C8A2FF, #D6B8FF)', boxShadow: '0 0 6px #C8A2FF' }}
          animate={{ rotateY: [0, 50, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        <motion.div
          className="w-3 h-5 rounded-[50%_50%_50%_0] origin-left scale-x-[-1]"
          style={{ background: 'radial-gradient(ellipse, #C8A2FF, #D6B8FF)', boxShadow: '0 0 6px #C8A2FF' }}
          animate={{ rotateY: [0, 50, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      </motion.div>

      <motion.p
        className="text-lilac/60 text-sm tracking-widest uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        loading something special...
      </motion.p>
    </motion.div>
  );
}
