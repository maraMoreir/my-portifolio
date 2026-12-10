import React from 'react';
import styled from 'styled-components';
import { pageList } from '../utils/pageList';

const PaginationNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  justify-content: center;
  align-items: center;
  margin-top: ${({ theme }) => theme.spacing.xl};
`;

const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 40px;
  height: 40px;
  padding: 0 ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(255, 255, 255, 0.15)')};
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(255, 255, 255, 0.05)')};
  color: ${({ theme }) => theme.colors.text};
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Ellipsis = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
  padding: 0 ${({ theme }) => theme.spacing.xs};
`;

interface PaginationProps {
  page: number;
  totalPages: number;
  label: string;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ page, totalPages, label, onPageChange }) => (
  <PaginationNav aria-label={label}>
    <PageButton onClick={() => onPageChange(page - 1)} disabled={page <= 1} aria-label="Página anterior">
      ‹
    </PageButton>
    {pageList(page, totalPages).map((pageNumber, position) =>
      pageNumber === null ? (
        <Ellipsis key={`gap-${position}`}>…</Ellipsis>
      ) : (
        <PageButton
          key={pageNumber}
          $active={pageNumber === page}
          onClick={() => onPageChange(pageNumber)}
          aria-current={pageNumber === page ? 'page' : undefined}
        >
          {pageNumber}
        </PageButton>
      ),
    )}
    <PageButton onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} aria-label="Próxima página">
      ›
    </PageButton>
  </PaginationNav>
);
