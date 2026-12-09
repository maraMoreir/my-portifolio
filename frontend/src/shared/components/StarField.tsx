import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

// Starry background from the 2023 portfolio (a slowly turning sphere of
// points), redrawn with a plain 2D canvas so the site doesn't ship three.js.
const Canvas = styled.canvas`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  /* Above the page content (like the 2023 site) so the stars also shine over
     the black hole; clicks go straight through. Below the fixed header. */
  z-index: 2;
  pointer-events: none;
`;

const SPHERE_RADIUS = 1.2;
const CAMERA_DISTANCE = 1;
const HALF_FOV = (75 / 2) * (Math.PI / 180);
const TILT = Math.PI / 4;

type Star = { x: number; y: number; z: number };

const randomPointInSphere = (radius: number): Star => {
  for (;;) {
    const x = Math.random() * 2 - 1;
    const y = Math.random() * 2 - 1;
    const z = Math.random() * 2 - 1;
    if (x * x + y * y + z * z <= 1) return { x: x * radius, y: y * radius, z: z * radius };
  }
};

export const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    // Fewer stars on small screens: same look, less work per frame.
    const count = window.innerWidth < 768 ? 1000 : 1700;
    const stars = Array.from({ length: count }, () => randomPointInSphere(SPHERE_RADIUS));

    let width = 0;
    let height = 0;
    let rotationX = 0;
    let rotationY = 0;
    let frame = 0;
    let lastTime = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#fff';

      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);
      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);
      const cosT = Math.cos(TILT);
      const sinT = Math.sin(TILT);
      const scale = height / 2 / Math.tan(HALF_FOV);

      for (const star of stars) {
        // Spin around X, then Y, then the fixed 45° tilt around Z.
        const y1 = star.y * cosX - star.z * sinX;
        const z1 = star.y * sinX + star.z * cosX;
        const x2 = star.x * cosY + z1 * sinY;
        const z2 = -star.x * sinY + z1 * cosY;
        const x3 = x2 * cosT - y1 * sinT;
        const y3 = x2 * sinT + y1 * cosT;

        const depth = CAMERA_DISTANCE - z2;
        if (depth < 0.05) continue;

        const screenX = width / 2 + (x3 / depth) * scale;
        const screenY = height / 2 - (y3 / depth) * scale;
        if (screenX < 0 || screenX > width || screenY < 0 || screenY > height) continue;

        const size = Math.min(0.9 / depth, 2.4);
        context.globalAlpha = Math.min(0.35 + 0.4 / depth, 1);
        context.fillRect(screenX, screenY, size, size);
      }
      context.globalAlpha = 1;
    };

    const tick = (time: number) => {
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.1) : 0;
      lastTime = time;
      rotationX -= delta / 10;
      rotationY -= delta / 15;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion || frame) return;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onResize = () => {
      resize();
      draw();
    };

    resize();
    draw();
    start();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  return <Canvas ref={canvasRef} aria-hidden="true" />;
};
