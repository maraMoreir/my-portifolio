import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';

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
  color: ${({ theme }) => theme.colors.text};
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

const Rocket: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2c3 2.2 4.5 5.6 4.5 9.5V16h-9v-4.5C7.5 7.6 9 4.2 12 2Z"
      fill="url(#rocket-body)"
      stroke="#E9DDFF"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9.5" r="1.7" fill="#05010F" stroke="#E9DDFF" strokeWidth="0.8" />
    <path d="M7.5 12.5 5 15.5V18l2.5-2M16.5 12.5l2.5 3V18l-2.5-2" stroke="#B388FF" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M10 17.5c.4 2 1.2 3.4 2 4.5.8-1.1 1.6-2.5 2-4.5" fill="#06B6D4" />
    <defs>
      <linearGradient id="rocket-body" x1="12" y1="2" x2="12" y2="16" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A855F7" />
        <stop offset="1" stopColor="#7B2CFF" />
      </linearGradient>
    </defs>
  </svg>
);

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
          <Rocket />
        </Button>
      )}
    </AnimatePresence>
  );
};
