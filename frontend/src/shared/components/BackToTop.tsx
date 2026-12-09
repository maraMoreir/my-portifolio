import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

const Button = styled(motion.button)`
  position: fixed;
  right: ${({ theme }) => theme.spacing.lg};
  bottom: ${({ theme }) => theme.spacing.lg};
  z-index: 900;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.colors.glow};
  background: rgba(5, 1, 15, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(123, 44, 255, 0.45);
  box-shadow: 0 0 18px rgba(123, 44, 255, 0.45);

  &:hover {
    border-color: ${({ theme }) => theme.colors.glow};
    box-shadow: 0 0 28px rgba(123, 44, 255, 0.75);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    right: ${({ theme }) => theme.spacing.md};
    bottom: ${({ theme }) => theme.spacing.md};
  }
`;

/** Rocket button that appears after some scrolling and flies the visitor back to the top. */
export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
      if (window.scrollY === 0) setLaunching(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const launch = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <Button
          type="button"
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
          onClick={launch}
          initial={{ opacity: 0, y: 30 }}
          animate={launching ? { opacity: 0, y: -80 } : { opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          whileHover={{ y: -4 }}
          transition={{ duration: launching ? 0.6 : 0.3 }}
        >
          <Rocket size={22} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      )}
    </AnimatePresence>
  );
};
