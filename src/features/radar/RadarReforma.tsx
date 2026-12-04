import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { env } from '../../config/env';
import { getRadarNews, type RadarNews } from '../../services/radarService';

const RadarSection = styled(Section)`
  min-height: auto;
`;

const Intro = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 720px;
  margin: 0 auto ${({ theme }) => theme.spacing.xl};
  line-height: 1.6;
`;

const NewsCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
  text-decoration: none;
`;

const NewsMeta = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const NewsTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.4;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  flex-grow: 1;
`;

const Topics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const Status = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/**
 * "Radar da Reforma": latest news about the tax reform (IBS, CBS, ISS) and its
 * fiscal documents (NF-e, CT-e, BP-e, DC-e, Notas Técnicas...). The API collects them
 * from news feeds; here we only list headline, source and date, linking to
 * the original article. Hidden when no API is configured.
 */
export const RadarReforma: React.FC = () => {
  const [news, setNews] = useState<RadarNews[]>([]);
  const [isLoading, setIsLoading] = useState(env.hasApi);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!env.hasApi) return;
    let cancelled = false;

    getRadarNews()
      .then((data) => {
        if (!cancelled) setNews(data);
      })
      .catch((err) => {
        console.error('Failed to load radar news:', err);
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!env.hasApi) return null;

  return (
    <RadarSection id="radar">
      <Container>
        <SectionTitle>Radar da Reforma</SectionTitle>
        <Intro>
          Novidades da Reforma Tributária: IBS, CBS, ISS e os documentos fiscais NF-e, NFC-e,
          NFS-e, CT-e, MDF-e, GNRE, BP-e (TM e TA), NFCom, DC-e e Notas Técnicas. Atualizado
          automaticamente.
        </Intro>

        {isLoading ? (
          <Status>Carregando notícias...</Status>
        ) : failed ? (
          <Status role="alert">Não foi possível carregar as notícias agora. Tente novamente mais tarde.</Status>
        ) : news.length === 0 ? (
          <Status>Nenhuma notícia encontrada ainda.</Status>
        ) : (
          <FadeInWhenVisible delay={0.1}>
            <Grid $columns={3}>
              {news.map((item) => (
                <NewsCard key={item.id} as="a" href={item.url} target="_blank" rel="noopener noreferrer" $glass>
                  <NewsMeta>
                    {item.source} · {formatDate(item.publishedAt)}
                  </NewsMeta>
                  <NewsTitle>{item.title}</NewsTitle>
                  <Topics>
                    {item.topics.map((topic) => (
                      <Tag key={topic}>{topic}</Tag>
                    ))}
                  </Topics>
                </NewsCard>
              ))}
            </Grid>
          </FadeInWhenVisible>
        )}
      </Container>
    </RadarSection>
  );
};
