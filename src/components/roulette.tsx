'use client';

import type { Prize } from '@/lib/types';
import { useEffect, useRef } from 'react';

interface RouletteProps {
  prizes: Prize[];
}

// Pre-defined color scheme for the wheel segments
const segmentColors = [
    "hsl(var(--primary))",
    "hsl(var(--accent))",
    "#3F3F46", // neutral-700
    "#F97316", // orange-500
    "#22C55E", // green-500
    "#EC4899", // pink-500
];

export function Roulette({ prizes }: RouletteProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(0);
  const isBrowser = typeof window !== 'undefined';

  const drawRoulette = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const numPrizes = prizes.length;
    const arcSize = (2 * Math.PI) / numPrizes;
    const center = canvas.width / 2;
    const radius = center * 0.9;
    const textRadius = radius * 0.7;
    const insideRadius = radius * 0.15;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `bold ${radius * 0.07}px "Space Grotesk", sans-serif`;

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(rotation.current);

    for (let i = 0; i < numPrizes; i++) {
      const angle = i * arcSize;
      ctx.fillStyle = segmentColors[i % segmentColors.length];

      ctx.beginPath();
      ctx.arc(0, 0, radius, angle, angle + arcSize, false);
      ctx.arc(0, 0, insideRadius, angle + arcSize, angle, true);
      ctx.fill();

      ctx.save();
      ctx.fillStyle = "hsl(var(--primary-foreground))";
      ctx.translate(
        textRadius * Math.cos(angle + arcSize / 2),
        textRadius * Math.sin(angle + arcSize / 2)
      );
      ctx.rotate(angle + arcSize / 2 + Math.PI / 2);
      const text = prizes[i].title;
      ctx.fillText(text, -ctx.measureText(text).width / 2, 0);
      ctx.restore();
    }
    ctx.restore();
    
    // Pointer
    ctx.fillStyle = '#FFD700'; // Gold color for the pointer
    ctx.beginPath();
    const pointerY = center - radius - radius*0.05;
    ctx.moveTo(center - radius*0.08, pointerY);
    ctx.lineTo(center + radius*0.08, pointerY);
    ctx.lineTo(center, pointerY + radius*0.1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "hsl(var(--background))";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Center circle
    ctx.fillStyle = "hsl(var(--background))";
    ctx.beginPath();
    ctx.arc(center, center, insideRadius * 0.8, 0, 2 * Math.PI);
    ctx.fill();
  };

  useEffect(() => {
    if (!isBrowser) return;

    const canvas = canvasRef.current;
    if (canvas) {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      ctx?.scale(dpr, dpr);
      drawRoulette();
    }
  }, [prizes, isBrowser]);

  return <canvas ref={canvasRef} className="h-full w-full"></canvas>;
}
