import React, { useEffect, useRef } from 'react';
import { DeviceType } from '../constants';
import { useReducedMotion } from '../hooks';

interface SpaceBackgroundProps {
  activeDevice: DeviceType;
}

const AMBIENT: Record<DeviceType, string> = {
  [DeviceType.MACBOOK]: 'rgba(99, 102, 241, 0.16)', // indigo
  [DeviceType.IPHONE]: 'rgba(59, 130, 246, 0.16)', // blue
  [DeviceType.IPAD]: 'rgba(236, 72, 153, 0.15)', // pink
  [DeviceType.WATCH]: 'rgba(249, 115, 22, 0.15)', // orange
};

interface Star {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

const SpaceBackground: React.FC<SpaceBackgroundProps> = ({ activeDevice }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let frame = 0;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((width * height) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.3 + 0.2,
        speedX: (Math.random() - 0.5) * 0.05,
        speedY: (Math.random() - 0.5) * 0.05,
        opacity: Math.random() * 0.75 + 0.1,
      }));
    };

    const draw = () => {
      const gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height));
      gradient.addColorStop(0, '#0f1014');
      gradient.addColorStop(1, '#000000');
      ctx.globalAlpha = 1;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#fff';
      for (const star of stars) {
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        if (!reducedMotion) {
          star.x = (star.x + star.speedX + width) % width;
          star.y = (star.y + star.speedY + height) % height;
        }
      }
      ctx.globalAlpha = 1;
      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };

    const onResize = () => {
      resize();
      if (reducedMotion) draw();
    };

    resize();
    draw();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-20 h-full w-full" aria-hidden />
      <div
        className="pointer-events-none fixed inset-0 -z-10 transition-[background] duration-1000 ease-in-out"
        style={{ background: `radial-gradient(circle at 50% 50%, ${AMBIENT[activeDevice]}, transparent 70%)` }}
        aria-hidden
      />
    </>
  );
};

export default SpaceBackground;
