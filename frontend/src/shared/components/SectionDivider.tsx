import React from 'react';
import styled, { keyframes } from 'styled-components';

const drift = keyframes`
  0%, 100% { background-position: 48% 50%; opacity: 0.85; }
  50% { background-position: 52% 50%; opacity: 1; }
`;

const Band = styled.div`
  position: relative;
  height: clamp(120px, 16vw, 220px);
  background: url('/media/scenes/divider-waves.webp') center / cover no-repeat;
  background-size: 110% auto;
  animation: ${drift} 14s ease-in-out infinite;
  mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent),
    linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
  mask-composite: intersect;
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);
  pointer-events: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    background-size: cover;
  }
`;

/** Decorative light-wave band that separates two sections. */
export const SectionDivider: React.FC = () => <Band aria-hidden="true" />;
