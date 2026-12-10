import React from 'react';
import styled from 'styled-components';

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
  mix-blend-mode: screen;
  mask-image: linear-gradient(to bottom, #000 60%, transparent 92%);
  -webkit-mask-image: linear-gradient(to bottom, #000 60%, transparent 92%);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 190%;
    transform: translate(-50%, -44%);
  }
`;

const POSTER = '/media/black-hole-poster.jpg';

export const BlackHole: React.FC = () => {
  return (
    <Video autoPlay muted loop playsInline preload="auto" poster={POSTER} aria-hidden="true">
      <source src="/media/black-hole.webm" type="video/webm" />
      <source src="/media/black-hole.mp4" type="video/mp4" />
    </Video>
  );
};
