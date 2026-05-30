'use client';

import { motion } from 'framer-motion';

const cards = [
  {
    emoji: '🦋',
    title: 'Kamu Hebat',
    text: 'Serius. Kadang kamu nggak sadar seberapa kuat dirimu sendiri.',
  },
  {
    emoji: '🌷',
    title: 'Kamu Berharga',
    text: 'Jangan pernah ngerasa kamu kurang ya. Kamu punya nilai yang nggak bisa diukur dengan apa pun.',
  },
  {
    emoji: '💜',
    title: 'Kamu Layak Bahagia',
    text: 'Dan aku harap hal-hal baik segera datang menghampiri kamu.',
  },
];

export default function Section2Cards() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            className="relative p-8 rounded-3xl border border-lilac/10 backdrop-blur-xl text-center group"
            style={{
              background: 'rgba(200,162,255,0.025)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(200,162,255,0.08)',
            }}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, delay: i * 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(200,162,255,0.12)' }}
          >
            {/* Floating emoji */}
            <motion.span
              className="text-4xl block mb-4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            >
              {card.emoji}
            </motion.span>

            <h3
              className="font-display italic text-xl text-lilac mb-3 font-medium"
              style={{ textShadow: '0 0 20px rgba(200,162,255,0.3)' }}
            >
              {card.title}
            </h3>

            <p className="text-lavender/75 text-sm leading-relaxed">
              {card.text}
            </p>

            {/* Hover glow */}
            <div className="absolute inset-0 rounded-3xl bg-lilac/0 group-hover:bg-lilac/3 transition-all duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
