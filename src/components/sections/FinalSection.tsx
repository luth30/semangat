'use client';

import { motion } from 'framer-motion';

const thankYouLines = [
  'Terima kasih karena masih bertahan.',
  'Terima kasih karena masih mencoba.',
  'Terima kasih karena masih berjalan.',
  'Terima kasih karena masih ada.',
];

export default function FinalSection() {
  return (
    <section className="relative min-h-[140vh] flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      {/* Moon */}
      <motion.div
        className="absolute top-[8%] left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 2.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="relative" style={{ width: 220, height: 220 }}>
          {/* Glow */}
          <motion.div
            className="absolute -inset-[60%] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(200,162,255,0.1) 0%, rgba(200,162,255,0.03) 40%, transparent 70%)' }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          {/* Body */}
          <div
            className="w-full h-full rounded-full"
            style={{
              background: 'radial-gradient(circle at 35% 35%, rgba(255,250,240,0.1), rgba(200,162,255,0.05) 50%, rgba(200,162,255,0.015) 100%)',
              boxShadow: '0 0 50px rgba(200,162,255,0.12), 0 0 100px rgba(200,162,255,0.06)',
            }}
          />
        </div>
      </motion.div>

      {/* Brighter ambient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(200,162,255,0.05), transparent 60%)' }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-xl mt-[25vh] space-y-8">
        {/* Title */}
        <motion.h2
          className="font-script text-4xl md:text-5xl text-lilac"
          style={{ textShadow: '0 0 25px rgba(200,162,255,0.5), 0 0 50px rgba(200,162,255,0.25)' }}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          Untuk Mona 💜
        </motion.h2>

        {/* Thank you lines */}
        <div className="space-y-4 pt-4">
          {thankYouLines.map((line, i) => (
            <motion.p
              key={i}
              className="font-display italic text-lg md:text-xl text-lavender"
              style={{ textShadow: '0 0 20px rgba(200,162,255,0.25)' }}
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 1, delay: 0.3 + i * 0.4 }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* After all text */}
        <motion.div
          className="pt-8 space-y-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 2 }}
        >
          <p className="font-display italic text-base md:text-lg text-lavender/70 leading-relaxed">
            Dan kalau suatu hari nanti kamu lupa betapa berharganya dirimu...
          </p>
          <p className="font-display italic text-base md:text-lg text-lilac/80 leading-relaxed">
            kamu selalu bisa balik ke halaman ini.
          </p>
        </motion.div>

        {/* Final quote */}
        <motion.div
          className="pt-12"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 2.5 }}
        >
          <p
            className="font-display italic text-xl md:text-2xl text-warm-white font-medium"
            style={{ textShadow: '0 0 30px rgba(200,162,255,0.5), 0 0 60px rgba(200,162,255,0.2)' }}
          >
            You&apos;re doing better than you think, Mona 🌸
          </p>
        </motion.div>
      </div>

      {/* Bottom garden - blooming flowers */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <div className="flex items-end justify-center gap-2 pb-4">
          {Array.from({ length: 11 }, (_, i) => {
            const h = 30 + Math.sin(i * 0.8) * 25 + ((i * 7 + 3) % 15);
            return (
              <motion.div
                key={i}
                className="flex flex-col items-center"
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
                style={{ transformOrigin: 'bottom center' }}
              >
                <motion.div
                  className="w-3 h-3 rounded-full mb-[-2px]"
                  style={{
                    background: i % 3 === 0 ? 'radial-gradient(circle, #F7D6E6, #E2D4FF)' : 'radial-gradient(circle, #C8A2FF, #D6B8FF)',
                    boxShadow: '0 0 8px rgba(200,162,255,0.4)',
                  }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                />
                <div className="w-[2px] rounded-full" style={{ height: h, background: 'linear-gradient(to top, #1a4d2e, #2d7a4a)' }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
