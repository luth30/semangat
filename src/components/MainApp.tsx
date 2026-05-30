'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './ui/LoadingScreen';
import SmoothScroll from './effects/SmoothScroll';
import Fireflies from './effects/Fireflies';
import Stars from './effects/Stars';
import Butterflies from './effects/Butterflies';
import FloatingPetals from './effects/FloatingPetals';
import FloatingHearts from './effects/FloatingHearts';
import CursorGlow from './effects/CursorGlow';
import AudioToggle from './ui/AudioToggle';
import HeroSection from './sections/HeroSection';
import Section1Letter from './sections/Section1Letter';
import Section2Cards from './sections/Section2Cards';
import Section3Butterfly from './sections/Section3Butterfly';
import Section4Comfort from './sections/Section4Comfort';
import FinalSection from './sections/FinalSection';

export default function MainApp() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SmoothScroll />

      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <Fireflies />
        <Stars />
        <Butterflies />
        <FloatingPetals />
        <FloatingHearts />
        <CursorGlow />
        <AudioToggle />

        <HeroSection />
        <Section1Letter />
        <Section2Cards />
        <Section3Butterfly />
        <Section4Comfort />
        <FinalSection />
      </motion.div>
    </>
  );
}
