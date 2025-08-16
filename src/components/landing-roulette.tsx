
'use client';

import { useEffect, useRef } from 'react';

const segmentColors = [
    "#A050BE", // primary
    "#222222", // background
    "#7DF9FF", // accent
    "#222222",
    "#A050BE",
    "#222222",
    "#7DF9FF",
    "#222222",
];

export function LandingRoulette() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    let rect = canvas.getBoundingClientRect();
    
    const setCanvasDimensions = () => {
        rect = canvas.parentElement!.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.scale(dpr, dpr);
    }
    
    setCanvasDimensions();

    const numPrizes = segmentColors.length;
    const arcSize = (2 * Math.PI) / numPrizes;
    
    const drawRoulette = (rot: number) => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const center = (canvas.width / dpr) / 2;
        const radius = center * 0.95;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(rot);

        for (let i = 0; i < numPrizes; i++) {
            const angle = i * arcSize;
            ctx.fillStyle = segmentColors[i];

            ctx.beginPath();
            ctx.moveTo(0,0);
            ctx.arc(0, 0, radius, angle, angle + arcSize, false);
            ctx.closePath();
            ctx.fill();
        }
        
        ctx.restore();

        // Center circle
        ctx.save();
        ctx.translate(center, center);
        ctx.fillStyle = '#222222';
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.15, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
    }

    let animationFrameId: number;

    const animate = () => {
        rotation.current += 0.005; 
        drawRoulette(rotation.current);
        animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener('resize', setCanvasDimensions);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setCanvasDimensions);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full"></canvas>;
}
