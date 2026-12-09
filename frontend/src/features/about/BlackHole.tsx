import React from 'react';
import styled from 'styled-components';

// Black hole video from the 2023 portfolio. The files are already turned
// upside down (disk on top) and scaled down from the original 4K.
const Video = styled.video`
  position: absolute;
  top: 0;
  left: 50%;
  width: max(100%, 1100px);
  aspect-ratio: 16 / 9;
  transform: translate(-50%, -46%);
  object-fit: cover;
  pointer-events: none;
  z-index: 0;
  /* Its dark background melts into the page, so the stars show through. */
  mix-blend-mode: screen;
  /* Fade the bottom edge so the video has no visible border on the page. */
  mask-image: linear-gradient(to bottom, #000 60%, transparent 92%);
  -webkit-mask-image: linear-gradient(to bottom, #000 60%, transparent 92%);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 190%;
    transform: translate(-50%, -44%);
  }
`;

const POSTER = '/media/black-hole-poster.jpg';

export const BlackHole: React.FC = () => {
  // Plays even with "reduce motion" on: it's a slow ambient loop with no
  // flashes, and many Windows PCs have that setting on by default.
  return (
    <Video autoPlay muted loop playsInline preload="auto" poster={POSTER} aria-hidden="true">
      <source src="/media/black-hole.webm" type="video/webm" />
      <source src="/media/black-hole.mp4" type="video/mp4" />
    </Video>
  );
};
