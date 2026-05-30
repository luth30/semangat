'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  const scrollToNext = () => {
    const el = document.getElementById('section-letter');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-lilac/8 blur-[120px]" />
      <div className="absolute bottom-[-150px] left-[-150px] w-[400px] h-[400px] rounded-full bg-soft-glow/6 blur-[100px]" />

      <div className="relative z-10 text-center max-w-2xl">
        {/* Title */}
        <motion.h1
          className="font-script text-5xl md:text-7xl text-lilac mb-6"
          style={{ textShadow: '0 0 20px rgba(200,162,255,0.5), 0 0 40px rgba(200,162,255,0.3), 0 0 80px rgba(200,162,255,0.15)' }}
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          Hai Mona 🌸
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-display italic text-lg md:text-xl text-lavender/80 leading-relaxed max-w-md mx-auto"
          style={{ textShadow: '0 0 20px rgba(200,162,255,0.2)' }}
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 1.2 }}
        >
          Aku cuma mau nyisihin sedikit ruang di internet untuk bilang sesuatu ke kamu.
        </motion.p>

        {/* Button */}
        <motion.button
          onClick={scrollToNext}
          className="mt-12 px-8 py-4 rounded-full border border-lilac/25 text-lavender text-sm tracking-[2px] backdrop-blur-xl cursor-pointer transition-all hover:bg-lilac/8 hover:border-lilac/50 hover:shadow-[0_0_30px_rgba(200,162,255,0.15)]"
          style={{ background: 'rgba(200,162,255,0.03)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Baca sampai habis ya 🦋
        </motion.button>
      </div>

      {/* Decorative flowers at bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-end gap-3 pointer-events-none">
        {[60, 90, 70, 50, 80].map((h, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.5 + i * 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            style={{ transformOrigin: 'bottom center' }}
          >
            <div className="w-3 h-3 rounded-full mb-[-2px]" style={{ background: 'radial-gradient(circle, #C8A2FF, #E2D4FF)', boxShadow: '0 0 8px rgba(200,162,255,0.4)' }} />
            <div className="w-[2px] rounded-full" style={{ height: h, background: 'linear-gradient(to top, #1a4d2e, #2d7a4a)' }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
