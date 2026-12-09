import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

type NebulaSide = 'left' | 'right';

// Soft purple/blue clouds behind each section, on alternating sides.
// Kept away from the edges so they fade out before the section ends (no visible seams).
const NEBULAS: Record<NebulaSide, string> = {
  left: `radial-gradient(ellipse 40% 22% at 12% 35%, rgba(168, 85, 247, 0.18), transparent 70%),
    radial-gradient(ellipse 32% 20% at 85% 65%, rgba(6, 182, 212, 0.1), transparent 70%)`,
  right: `radial-gradient(ellipse 40% 22% at 88% 35%, rgba(6, 182, 212, 0.12), transparent 70%),
    radial-gradient(ellipse 32% 20% at 15% 65%, rgba(168, 85, 247, 0.14), transparent 70%)`,
};

const Wrapper = styled(motion.div)<{ $nebula: NebulaSide }>`
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: ${({ $nebula }) => NEBULAS[$nebula]};
  }
`;

interface RevealProps {
  nebula: NebulaSide;
  children: React.ReactNode;
}

/** A Home section that drifts in from the depth of space when it scrolls into view. */
export const Reveal: React.FC<RevealProps> = ({ nebula, children }) => (
  <Wrapper
    $nebula={nebula}
    initial={{ opacity: 0, y: 60, scale: 0.97 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </Wrapper>
);
