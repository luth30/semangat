'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Section3Butterfly() {
  const [stage, setStage] = useState(0); // 0=button, 1=msg1, 2=msg2, 3=msg3

  const handleClick = () => {
    setStage(1);
    setTimeout(() => setStage(2), 2500);
    setTimeout(() => setStage(3), 5000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      {/* Ambient glow */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(200,162,255,0.06), transparent)' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Quote */}
      <motion.p
        className="font-display italic text-xl md:text-2xl text-lavender/80 text-center max-w-lg mb-12 leading-relaxed"
        style={{ textShadow: '0 0 20px rgba(200,162,255,0.2)' }}
        initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        &ldquo;Sama seperti kupu-kupu yang butuh waktu untuk berubah, semua proses yang lagi kamu jalanin juga punya tujuan yang indah.&rdquo;
      </motion.p>

      {/* Interactive area */}
      <div className="relative z-10 text-center min-h-[200px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {stage === 0 && (
            <motion.button
              key="btn"
              onClick={handleClick}
              className="px-8 py-4 rounded-full border border-lilac/25 text-lavender text-sm tracking-[2px] backdrop-blur-xl cursor-pointer transition-all hover:bg-lilac/8 hover:border-lilac/50"
              style={{ background: 'rgba(200,162,255,0.03)', boxShadow: '0 0 20px rgba(200,162,255,0.08)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Klik Aku ✨
            </motion.button>
          )}

          {stage === 1 && (
            <motion.p
              key="msg1"
              className="font-display italic text-xl md:text-2xl text-lavender"
              style={{ textShadow: '0 0 25px rgba(200,162,255,0.3)' }}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1 }}
            >
              Ada sesuatu yang ingin aku bilang...
            </motion.p>
          )}

          {stage === 2 && (
            <motion.p
              key="msg2"
              className="font-display italic text-2xl md:text-3xl text-lilac font-medium"
              style={{ textShadow: '0 0 30px rgba(200,162,255,0.4)' }}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1 }}
            >
              Aku bangga sama kamu.
            </motion.p>
          )}

          {stage === 3 && (
            <motion.p
              key="msg3"
              className="font-display italic text-xl md:text-2xl text-soft-glow"
              style={{ textShadow: '0 0 25px rgba(214,184,255,0.4)' }}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2 }}
            >
              Dan mungkin kamu perlu lebih sering bangga sama dirimu sendiri juga.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative mini butterflies */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8 pointer-events-none">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="flex items-center"
            animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          >
            <div className="w-2.5 h-4 rounded-[50%_50%_50%_0] origin-right" style={{ background: 'radial-gradient(ellipse, #C8A2FF, #E2D4FF)', boxShadow: '0 0 5px rgba(200,162,255,0.3)' }} />
            <div className="w-2.5 h-4 rounded-[50%_50%_50%_0] origin-left scale-x-[-1]" style={{ background: 'radial-gradient(ellipse, #C8A2FF, #E2D4FF)', boxShadow: '0 0 5px rgba(200,162,255,0.3)' }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
