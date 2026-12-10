import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const Canvas = styled.canvas`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
`;

const SPHERE_RADIUS = 1.2;
const CAMERA_DISTANCE = 1;
const HALF_FOV = (75 / 2) * (Math.PI / 180);
const TILT = Math.PI / 4;

type Star = { x: number; y: number; z: number };

const randomPointInSphere = (radius: number): Star => {
  for (;;) {
    const randomX = Math.random() * 2 - 1;
    const randomY = Math.random() * 2 - 1;
    const randomZ = Math.random() * 2 - 1;
    if (randomX ** 2 + randomY ** 2 + randomZ ** 2 <= 1) {
      return { x: randomX * radius, y: randomY * radius, z: randomZ * radius };
    }
  }
};

export const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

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
      const cosTilt = Math.cos(TILT);
      const sinTilt = Math.sin(TILT);
      const scale = height / 2 / Math.tan(HALF_FOV);

      for (const star of stars) {
        const rotatedY = star.y * cosX - star.z * sinX;
        const rotatedZ = star.y * sinX + star.z * cosX;
        const spunX = star.x * cosY + rotatedZ * sinY;
        const spunZ = -star.x * sinY + rotatedZ * cosY;
        const tiltedX = spunX * cosTilt - rotatedY * sinTilt;
        const tiltedY = spunX * sinTilt + rotatedY * cosTilt;

        const depth = CAMERA_DISTANCE - spunZ;
        if (depth < 0.05) continue;

        const screenX = width / 2 + (tiltedX / depth) * scale;
        const screenY = height / 2 - (tiltedY / depth) * scale;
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
      if (frame) return;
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
  }, []);

  return <Canvas ref={canvasRef} aria-hidden="true" />;
};
