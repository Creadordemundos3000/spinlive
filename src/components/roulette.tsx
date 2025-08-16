
'use client';

import type { Prize } from '@/lib/types';
import { useEffect, useRef, useState } from 'react';

interface RouletteProps {
  prizes: Prize[];
  isSpinning: boolean;
  spinResult: Prize | null;
}

const segmentColors = [
    "hsl(var(--primary))",
    "hsl(var(--accent))",
    "#3F3F46", // neutral-700
    "#F97316", // orange-500
    "#22C55E", // green-500
    "#EC4899", // pink-500
];

export function Roulette({ prizes, isSpinning, spinResult }: RouletteProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(0);
  const spinVelocity = useRef(0);
  const finalAngle = useRef(0);
  const [spinStartTime, setSpinStartTime] = useState<number | null>(null);

  const prizeAngles = useRef<number[]>([]);

  const drawRoulette = (rot: number) => {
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
    ctx.rotate(rot);

    for (let i = 0; i < numPrizes; i++) {
      const angle = i * arcSize;
       prizeAngles.current[i] = angle;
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
    ctx.fillStyle = '#FFD700';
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
    const canvas = canvasRef.current;
    if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        const ctx = canvas.getContext('2d');
        ctx?.scale(dpr, dpr);
        drawRoulette(rotation.current);
    }
  }, [prizes]);

  useEffect(() => {
    if (isSpinning) {
        setSpinStartTime(Date.now());
        spinVelocity.current = 0.3; // Initial velocity

        if (spinResult) {
          const prizeIndex = prizes.findIndex(p => p.id === spinResult.id);
          const arcSize = (2 * Math.PI) / prizes.length;
          // Calculate the middle of the winning prize segment
          const prizeAngle = prizeAngles.current[prizeIndex] + arcSize / 2;
          // Calculate final angle to stop at the prize
          // Add random offset within the segment and multiple full rotations
          const randomOffset = (Math.random() - 0.5) * arcSize * 0.8;
          finalAngle.current = (2 * Math.PI) - prizeAngle + randomOffset + (Math.PI * 10); // Stop pointer at the top
        } else {
            finalAngle.current = Math.random() * Math.PI * 2 + (Math.PI * 10);
        }

    }
  }, [isSpinning, spinResult, prizes]);


  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
        if (isSpinning && spinStartTime) {
            const elapsedTime = Date.now() - spinStartTime;
            const spinDuration = 5000; // 5 seconds
            
            if (elapsedTime < spinDuration) {
                const timeFraction = elapsedTime / spinDuration;
                // Ease-out cubic function: starts fast, slows down at the end
                const easeOutCubic = 1 - Math.pow(1 - timeFraction, 5);
                rotation.current = easeOutCubic * finalAngle.current;
            } else {
                rotation.current = finalAngle.current;
            }
            drawRoulette(rotation.current);
            animationFrameId = requestAnimationFrame(animate);
        }
    };

    if (isSpinning) {
      animate();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isSpinning, spinStartTime, finalAngle.current]);

  return <canvas ref={canvasRef} className="h-full w-full"></canvas>;
}
