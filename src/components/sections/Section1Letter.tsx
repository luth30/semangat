'use client';

import { motion } from 'framer-motion';

const lines = [
  { text: 'Hai Mona,', bold: true },
  { text: '' },
  { text: 'Aku nggak tahu akhir-akhir ini kamu lagi ngadepin apa.' },
  { text: '' },
  { text: 'Mungkin ada hal yang bikin kamu capek.' },
  { text: 'Mungkin ada hal yang bikin kamu sedih.' },
  { text: 'Atau mungkin ada banyak hal yang kamu simpan sendiri.' },
  { text: '' },
  { text: 'Tapi aku cuma mau bilang...' },
  { text: '' },
  { text: 'Makasih ya.', bold: true, glow: true },
  { text: '' },
  { text: 'Makasih karena sampai hari ini kamu masih bertahan.' },
  { text: '' },
  { text: 'Makasih karena masih bangun setiap pagi.' },
  { text: 'Makasih karena masih mencoba walaupun nggak selalu mudah.' },
  { text: 'Makasih karena masih berjalan meskipun kadang langkahnya berat.' },
  { text: '' },
  { text: 'Aku tahu nggak semua hari itu menyenangkan.' },
  { text: '' },
  { text: 'Ada hari yang bikin senyum.' },
  { text: 'Ada hari yang bikin nangis.' },
  { text: 'Ada hari yang bikin pengen menyerah.' },
  { text: '' },
  { text: 'Tapi lihat deh...' },
  { text: '' },
  { text: 'Kamu masih ada di sini.', bold: true, glow: true },
  { text: '' },
  { text: 'Dan menurutku itu keren banget.', bold: true, glow: true },
];

export default function Section1Letter() {
  return (
    <section id="section-letter" className="relative min-h-screen flex items-center justify-center px-4 py-24">
      <motion.div
        className="relative max-w-lg w-full p-8 md:p-12 rounded-3xl border border-lilac/10 backdrop-blur-xl"
        style={{
          background: 'rgba(200,162,255,0.025)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(200,162,255,0.08)',
        }}
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Shimmer */}
        <motion.div
          className="absolute -inset-1/2 pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(200,162,255,0.04) 0%, transparent 60%)' }}
          animate={{ x: ['0%', '8%', '0%'], y: ['0%', '8%', '0%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative z-10 space-y-1">
          {lines.map((line, i) => {
            if (line.text === '') return <div key={i} className="h-4" />;
            return (
              <motion.p
                key={i}
                className={`font-display italic leading-relaxed ${
                  line.bold ? 'text-lg md:text-xl text-lilac font-medium' : 'text-base md:text-lg text-lavender/85'
                }`}
                style={line.glow ? { textShadow: '0 0 25px rgba(200,162,255,0.4)' } : undefined}
                initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.8, delay: 0.05 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {line.text}
              </motion.p>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
