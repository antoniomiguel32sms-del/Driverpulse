import React, { useEffect, useRef } from 'react';

export const SnowEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Generate 80 snowflakes
    const numFlakes = 80;
    const flakes = Array.from({ length: numFlakes }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3 + 1,
      density: Math.random() * 1 + 0.5,
      opacity: Math.random() * 0.7 + 0.3,
      sway: Math.random() * 0.02 - 0.01,
    }));

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      angle += 0.01;

      for (let i = 0; i < numFlakes; i++) {
        const flake = flakes[i];
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2, true);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        // Move flake
        flake.y += Math.cos(angle + flake.density) + 1 + flake.r / 2;
        flake.x += Math.sin(angle) * 1.2 + flake.sway;

        // Reset flake when it goes off screen
        if (flake.y > height) {
          flakes[i] = {
            x: Math.random() * width,
            y: -10,
            r: flake.r,
            density: flake.density,
            opacity: flake.opacity,
            sway: flake.sway,
          };
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20"
      style={{ opacity: 0.8 }}
    />
  );
};
