
'use client';

import type { Prize } from '@/lib/types';
import { useEffect, useRef, useState } from 'react';

interface RouletteProps {
  prizes: Prize[];
  isSpinning: boolean;
  spinResult: Prize | null;
}

// Casino-style colors
const segmentColors = [
    "#D4AF37", // Gold for the big prize!
    "#C81D25", // Deep Red
    "#212121", // Near Black
    "#C81D25",
    "#212121",
    "#C81D25",
];
const prizeTextColor = "#FFFFFF";
const woodColorDark = "#5C3D2E";
const woodColorLight = "#8D6E63";
const metalColorDark = "#BDBDBD";
const metalColorLight = "#F5F5F5";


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
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Outer Wood Border
    const woodGradient = ctx.createRadialGradient(center, center, radius * 0.9, center, center, radius);
    woodGradient.addColorStop(0, woodColorLight);
    woodGradient.addColorStop(1, woodColorDark);
    ctx.fillStyle = woodGradient;
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, 2 * Math.PI);
    ctx.fill();

    // 2. Save context and rotate for drawing segments
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(rot);

    const textRadius = radius * 0.65;
    const insideRadius = radius * 0.2;

    for (let i = 0; i < numPrizes; i++) {
      const angle = i * arcSize;
       prizeAngles.current[i] = angle;
       // The first prize gets the special 'gold' color
      ctx.fillStyle = segmentColors[i % segmentColors.length]; 

      // Draw segment
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.arc(0, 0, radius * 0.9, angle, angle + arcSize, false);
      ctx.closePath();
      ctx.fill();

      // Draw segment separator
      ctx.strokeStyle = '#E0E0E0'; 
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.fillStyle = prizeTextColor;
      ctx.font = `bold ${radius * 0.08}px "Space Grotesk", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.translate(
        textRadius * Math.cos(angle + arcSize / 2),
        textRadius * Math.sin(angle + arcSize / 2)
      );
      ctx.rotate(angle + arcSize / 2 + Math.PI / 2);
      const text = prizes[i].title;
      ctx.fillText(text, 0, 0);
      ctx.restore();
    }
    
    ctx.restore(); // Restore context after drawing segments

    // 3. Draw Center Metal Hub
    const metalGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, insideRadius);
    metalGradient.addColorStop(0, metalColorLight);
    metalGradient.addColorStop(1, metalColorDark);

    ctx.save();
    ctx.translate(center, center);
    ctx.fillStyle = metalGradient;
    ctx.beginPath();
    ctx.arc(0, 0, insideRadius, 0, 2 * Math.PI);
    ctx.fill();

    ctx.strokeStyle = metalColorDark;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    
    // 4. Draw Pointer (the "ball")
    const pointerRadius = radius * 0.05;
    const pointerY = center - (radius * 0.88) + pointerRadius;

    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(center, pointerY, pointerRadius, 0, 2 * Math.PI);
    ctx.fill();
    
    // Add a little shine to the ball
    const shineGradient = ctx.createRadialGradient(center - pointerRadius*0.3, pointerY - pointerRadius*0.3, 1, center, pointerY, pointerRadius);
    shineGradient.addColorStop(0, 'rgba(255,255,255,0.8)');
    shineGradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shineGradient;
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
