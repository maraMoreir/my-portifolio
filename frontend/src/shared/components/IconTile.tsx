import React from 'react';
import styled from 'styled-components';
import type { LucideIcon } from 'lucide-react';

const Tile = styled.span<{ $size: number }>`
  flex-shrink: 0;
  display: inline-grid;
  place-items: center;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.glow};
  background: rgba(123, 44, 255, 0.1);
  border: 1px solid rgba(179, 136, 255, 0.25);
`;

interface IconTileProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

/** One line icon in a small rounded tile: the single icon style used across the site. */
export const IconTile: React.FC<IconTileProps> = ({ icon: Icon, size = 48, className }) => (
  <Tile $size={size} className={className} aria-hidden="true">
    <Icon size={Math.round(size * 0.5)} strokeWidth={1.75} />
  </Tile>
);
