import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const Video = styled.video`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
`;

interface SceneVideoProps {
  /** Base path without extension: `${name}.webm`, `${name}.mp4` and `${name}.webp` (poster) must exist. */
  name: string;
  className?: string;
  preload?: 'auto' | 'metadata' | 'none';
}

/**
 * Silent looping background video with a WebP poster.
 * Pauses while off screen so several loops on the page don't compete for the GPU.
 */
export const SceneVideo: React.FC<SceneVideoProps> = ({ name, className, preload = 'metadata' }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <Video
      ref={ref}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload={preload}
      poster={`${name}.webp`}
      aria-hidden="true"
    >
      <source src={`${name}.webm`} type="video/webm" />
      <source src={`${name}.mp4`} type="video/mp4" />
    </Video>
  );
};
