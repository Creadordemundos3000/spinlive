
'use client';

import { useEffect, useRef } from 'react';

const segmentColors = [
    "#D8B4FE", // primary
    "#111111", // background
    "#A78BFA", // accent
    "#111111",
    "#D8B4FE",
    "#111111",
    "#A78BFA",
    "#111111",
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
        const radius = center * 0.98;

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
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.1, 0, 2 * Math.PI);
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

    const handleResize = () => {
        setCanvasDimensions();
        drawRoulette(rotation.current);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full"></canvas>;
}
