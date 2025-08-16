'use client';

import { useEffect, useRef } from 'react';

const segmentColors = [
    "#D4AF37",
    "#C81D25",
    "#212121",
    "#C81D25",
    "#212121",
    "#C81D25",
    "#212121",
    "#C81D25",
];
const prizeTextColor = "#FFFFFF";
const woodColorDark = "#5C3D2E";
const woodColorLight = "#8D6E63";
const metalColorDark = "#BDBDBD";
const metalColorLight = "#F5F5F5";


export function LandingRoulette() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const numPrizes = segmentColors.length;
    const arcSize = (2 * Math.PI) / numPrizes;
    const center = canvas.width / (2 * dpr);
    const radius = center * 0.9;
    
    const drawRoulette = (rot: number) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(rot);

        for (let i = 0; i < numPrizes; i++) {
            const angle = i * arcSize;
            ctx.fillStyle = segmentColors[i];

            ctx.beginPath();
            ctx.moveTo(0,0);
            ctx.arc(0, 0, radius * 0.9, angle, angle + arcSize, false);
            ctx.closePath();
            ctx.fill();
            
            ctx.strokeStyle = '#E0E0E0'; 
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        
        ctx.restore();

        const metalGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.2);
        metalGradient.addColorStop(0, metalColorLight);
        metalGradient.addColorStop(1, metalColorDark);

        ctx.save();
        ctx.translate(center, center);
        ctx.fillStyle = metalGradient;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.2, 0, 2 * Math.PI);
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

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full"></canvas>;
}
