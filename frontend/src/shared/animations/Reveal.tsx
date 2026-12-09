import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

type NebulaSide = 'left' | 'right';

// Soft purple/blue clouds behind each section, on alternating sides.
const NEBULAS: Record<NebulaSide, string> = {
  left: `radial-gradient(ellipse 45% 35% at 8% 25%, rgba(168, 85, 247, 0.22), transparent 70%),
    radial-gradient(ellipse 35% 30% at 85% 80%, rgba(6, 182, 212, 0.14), transparent 70%)`,
  right: `radial-gradient(ellipse 45% 35% at 92% 30%, rgba(6, 182, 212, 0.16), transparent 70%),
    radial-gradient(ellipse 40% 30% at 12% 85%, rgba(168, 85, 247, 0.18), transparent 70%)`,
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
