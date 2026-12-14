import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Container, Section } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { formatDate } from '../../shared/utils/formatDate';
import { NEWS_ITEMS, type NewsItem } from './newsData';
import { findNewsItem } from './newsUtils';

const PageSection = styled(Section)`
  min-height: auto;
`;

const Article = styled(Card)`
  max-width: 760px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 600px) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const BackLink = styled(Link)`
  display: block;
  width: fit-content;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const CategoryBadge = styled.span`
  display: inline-block;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 700;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: ${({ theme }) => theme.colors.text};
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.3;
  margin: ${({ theme }) => theme.spacing.sm} 0;

  @media (max-width: 600px) {
    font-size: ${({ theme }) => theme.fontSizes.xl};
  }
`;

const Meta = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Topics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  margin: ${({ theme }) => theme.spacing.md} 0 ${({ theme }) => theme.spacing.lg};
`;

const Lead = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.7;
  padding-bottom: ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  p + p {
    margin-top: ${({ theme }) => theme.spacing.sm};
  }
`;

const Body = styled.div`
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.75;

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    margin: ${({ theme }) => theme.spacing.lg} 0 ${({ theme }) => theme.spacing.sm};
  }

  p + p {
    margin-top: ${({ theme }) => theme.spacing.sm};
  }
`;

const Highlights = styled.aside`
  margin-top: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.md};
  border-left: 3px solid ${({ theme }) => theme.colors.primary};
  background: rgba(255, 255, 255, 0.04);
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.md};
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }

  ul {
    margin: 0;
    padding-left: ${({ theme }) => theme.spacing.md};
  }

  li + li {
    margin-top: 4px;
  }
`;

const References = styled.nav`
  margin-top: ${({ theme }) => theme.spacing.xl};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.md};
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }

  ul {
    margin: 0;
    padding-left: ${({ theme }) => theme.spacing.md};
  }

  li + li {
    margin-top: 4px;
  }

  a {
    color: ${({ theme }) => theme.colors.glow};
  }
`;

const Source = styled.p`
  margin-top: ${({ theme }) => theme.spacing.xl};
  padding-top: ${({ theme }) => theme.spacing.md};
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};

  a {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.glow};
  }
`;

const NotFound = styled.p`
  color: ${({ theme }) => theme.colors.text};
`;

const BACK = '/#novidades';

export const NewsArticle: React.FC<{ id: string | undefined; items?: NewsItem[] }> = ({ id, items = NEWS_ITEMS }) => {
  const item = findNewsItem(items, id);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (!item) return;
    const previous = document.title;
    document.title = `${item.title} | Blog`;
    return () => {
      document.title = previous;
    };
  }, [item]);

  return (
    <PageSection>
      <Container>
        <Article as="article" $glass>
          <BackLink to={BACK}>← Voltar para o Blog</BackLink>
          {item ? (
            <>
              <CategoryBadge>{item.category}</CategoryBadge>
              <Title>{item.title}</Title>
              <Meta>Publicado em {formatDate(item.publishedAt)}</Meta>
              <Topics>
                {item.topics.map((itemTopic) => (
                  <Tag key={itemTopic}>{itemTopic}</Tag>
                ))}
              </Topics>
              <Lead>
                {item.summary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Lead>
              <Body>
                {item.article.map((section) => (
                  <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </section>
                ))}
              </Body>
              <Highlights>
                <h2>Principais pontos</h2>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </Highlights>
              {item.references && item.references.length > 0 && (
                <References>
                  <h2>Referências</h2>
                  <ul>
                    {item.references.map((reference) => (
                      <li key={reference.url}>
                        <a href={reference.url} target="_blank" rel="noopener noreferrer">
                          {reference.name} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </References>
              )}
              <Source>
                Fonte oficial:{' '}
                <a href={item.source.url} target="_blank" rel="noopener noreferrer">
                  {item.source.name} ↗
                </a>
              </Source>
            </>
          ) : (
            <NotFound>Este artigo não foi encontrado.</NotFound>
          )}
        </Article>
      </Container>
    </PageSection>
  );
};
