'use client';

import { useEffect, useRef } from 'react';

export default function Stars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = window.innerWidth < 768 ? 70 : 130;
    const stars: { x: number; y: number; size: number; alpha: number; speed: number; dir: number }[] = [];

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }

    resize();
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.3 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.012 + 0.003,
        dir: Math.random() > 0.5 ? 1 : -1,
      });
    }

    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      stars.forEach((s) => {
        s.alpha += s.speed * s.dir;
        if (s.alpha >= 1) s.dir = -1;
        if (s.alpha <= 0.1) s.dir = 1;
        ctx!.save();
        ctx!.globalAlpha = s.alpha * 0.5;
        ctx!.fillStyle = '#E2D4FF';
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      });
      animRef.current = requestAnimationFrame(animate);
    }

    animate();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-50" />;
}
