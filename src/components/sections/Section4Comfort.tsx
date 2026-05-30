'use client';

import { motion } from 'framer-motion';

const paragraphs = [
  'Kadang kita terlalu sibuk nyalahin diri sendiri sampai lupa kalau sebenarnya kita sudah sejauh ini.',
  '',
  'Kalau hari ini berat,\nistirahat sebentar nggak apa-apa.',
  '',
  'Kalau hari ini capek,\ntarik napas dulu nggak apa-apa.',
  '',
  'Kalau hari ini kamu cuma bisa bertahan,\nitu juga nggak apa-apa.',
  '',
  'Nggak semua kemenangan harus besar.',
  '',
  'Kadang kemenangan terbesar adalah tetap lanjut meskipun semuanya terasa sulit.',
];

export default function Section4Comfort() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Floating flowers decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { x: '8%', y: '15%', size: 12, delay: 0 },
          { x: '88%', y: '25%', size: 10, delay: 1 },
          { x: '12%', y: '70%', size: 14, delay: 2 },
          { x: '82%', y: '75%', size: 11, delay: 1.5 },
          { x: '50%', y: '5%', size: 9, delay: 0.5 },
          { x: '30%', y: '90%', size: 13, delay: 2.5 },
          { x: '70%', y: '88%', size: 10, delay: 3 },
        ].map((f, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: f.x,
              top: f.y,
              width: f.size,
              height: f.size,
              background: 'radial-gradient(circle, #C8A2FF, #E2D4FF)',
              boxShadow: '0 0 10px rgba(200,162,255,0.3)',
            }}
            animate={{ y: [0, -10, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-lg text-center space-y-1">
        {paragraphs.map((text, i) => {
          if (text === '') return <div key={i} className="h-5" />;
          return (
            <motion.p
              key={i}
              className="font-display italic text-base md:text-lg text-lavender/85 leading-relaxed whitespace-pre-line"
              style={{ textShadow: '0 0 15px rgba(200,162,255,0.15)' }}
              initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.8, delay: 0.04 * i }}
            >
              {text}
            </motion.p>
          );
        })}
      </div>
    </section>
  );
}
