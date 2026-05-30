'use client';

import { useEffect, useRef } from 'react';

export default function AudioToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const audio = new Audio('/music.mp3');
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    const play = () => {
      if (started.current) return;
      started.current = true;
      audio.play().catch(() => {});
    };

    // Try autoplay immediately
    audio.play().then(() => {
      started.current = true;
    }).catch(() => {
      // Browser blocked — play on first user interaction
      document.addEventListener('click', play, { once: true });
      document.addEventListener('touchstart', play, { once: true });
      document.addEventListener('scroll', play, { once: true });
      document.addEventListener('keydown', play, { once: true });
    });

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
      document.removeEventListener('click', play);
      document.removeEventListener('touchstart', play);
      document.removeEventListener('scroll', play);
      document.removeEventListener('keydown', play);
    };
  }, []);

  // No visible UI — music plays automatically
  return null;
}
