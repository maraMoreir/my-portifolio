import styled from 'styled-components';

// Short intro under a section title, with the green "updated automatically" badge.
// Shared by the Radar and the Blog.
export const Intro = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 760px;
  /* Compact: close to the title and to the filters below. */
  margin: -40px auto ${({ theme }) => theme.spacing.lg};
  line-height: 1.6;

  p + p {
    margin-top: ${({ theme }) => theme.spacing.sm};
  }
`;

export const LiveBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  border: 1px solid rgba(46, 204, 113, 0.5);
  color: #2ecc71;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #2ecc71;
  }
`;

export const Lead = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
`;
