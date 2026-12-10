import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { env } from '../../config/env';
import { searchRadarNews, type RadarPage } from '../../services/radarService';
import { Intro, LiveBadge, Lead } from '../../shared/components/SectionIntro';
import { Pagination } from '../../shared/components/Pagination';
import { PAGE_SIZE, TOPIC_GROUPS, type TopicFilter } from './radarUtils';
import { impactLevel, isNewTechnicalNote, isOfficialSource, newsAgency, newsImpacts, newsType } from './radarInsights';

const RadarSection = styled(Section)`
  min-height: auto;
`;

const CardHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const TypeBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 700;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: ${({ theme }) => theme.colors.text};
`;

const SourceBadge = styled.span<{ $official: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  border: 1px solid ${({ $official }) => ($official ? 'rgba(46, 204, 113, 0.6)' : 'rgba(255, 255, 255, 0.2)')};
  color: ${({ $official, theme }) => ($official ? '#2ecc71' : theme.colors.textSecondary)};
`;

const NewBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 700;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
`;

const Agency = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const IMPACT_COLORS = { confirmado: '#ff6b6b', 'possível': '#f5a623', informativo: '#8a94a6' } as const;

const Impact = styled.div<{ $level: keyof typeof IMPACT_COLORS }>`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm};
  border-left: 3px solid ${({ $level }) => IMPACT_COLORS[$level]};
  background: rgba(255, 255, 255, 0.04);
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};

  strong {
    display: block;
    color: ${({ $level }) => IMPACT_COLORS[$level]};
    margin-bottom: 2px;
  }

  ul {
    margin: 0;
    padding-left: ${({ theme }) => theme.spacing.md};
  }
`;

const SourceLink = styled.span`
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};
`;

const NewsCard = styled(Card)<{ $highlight?: boolean }>`
  ${({ $highlight, theme }) => ($highlight ? `border: 1px solid ${theme.colors.primary}; box-shadow: 0 0 18px rgba(123, 44, 255, 0.35);` : '')}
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
  margin-bottom: ${({ theme }) => theme.spacing.sm};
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

const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const TopicBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
  justify-content: center;
`;

const TopicButton = styled(Tag).attrs({ as: 'button', type: 'button' })<{ $active?: boolean }>`
  cursor: pointer;
  font-family: inherit;
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(123, 44, 255, 0.2)')};
  transition: background ${({ theme }) => theme.transition.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }
`;

const RetryButton = styled.button`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid rgba(179, 136, 255, 0.4);
  background: rgba(123, 44, 255, 0.15);
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }
`;

const ResultCount = styled.p`
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const RETRY_DELAYS_MS = [5000, 10000, 20000];

export const TaxReformRadar: React.FC<{ retryDelaysMs?: number[] }> = ({ retryDelaysMs = RETRY_DELAYS_MS }) => {
  const [response, setResponse] = useState<{ key: string; data: RadarPage | null; failed: boolean } | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const isFirstLoad = useRef(true);

  const [reloads, setReloads] = useState(0);
  const [waking, setWaking] = useState(false);
  const requestKey = JSON.stringify([topic, page, reloads]);

  useEffect(() => {
    if (!env.hasApi) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const load = (attempt: number) => {
      searchRadarNews({ topic: topic ?? undefined, page, pageSize: PAGE_SIZE })
        .then((data) => {
          if (cancelled) return;
          setWaking(false);
          setResponse({ key: requestKey, data, failed: false });
        })
        .catch((error) => {
          if (cancelled) return;
          if (attempt < retryDelaysMs.length) {
            setWaking(true);
            timer = setTimeout(() => load(attempt + 1), retryDelaysMs[attempt]);
            return;
          }
          console.error('Failed to load radar news:', error);
          setWaking(false);
          setResponse((previous) => ({ key: requestKey, data: previous?.data ?? null, failed: true }));
        });
    };
    load(0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [topic, page, requestKey, retryDelaysMs]);

  const result = response?.data ?? null;
  const isLoading = response?.key !== requestKey;
  const failed = !isLoading && Boolean(response?.failed);

  const goToPage = (next: number) => {
    setPage(next);
    if (!isFirstLoad.current) sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    isFirstLoad.current = false;
  }, []);

  const toggleTopic = (value: string) => {
    setTopic((currentTopic) => (currentTopic === value ? null : value));
    setPage(1);
  };

  const selectTopic = (value: string) => {
    setTopic(value);
    setPage(1);
  };

  const isActive = (filter: TopicFilter) =>
    topic === filter.value || Boolean(filter.refinements?.some((refinement) => refinement.value === topic));
  const openFilter = TOPIC_GROUPS.flatMap((group) => group.filters).find((filter) => filter.refinements && isActive(filter));

  if (!env.hasApi) return null;

  const items = result?.items ?? [];
  const totalPages = result?.totalPages ?? 0;
  const filtering = Boolean(topic);

  return (
    <RadarSection id="radar" ref={sectionRef}>
      <Container>
        <SectionTitle>Radar da Reforma Tributária</SectionTitle>
        <Intro>
          <LiveBadge>Atualizado automaticamente</LiveBadge>
          <Lead>Acompanhe as principais atualizações da Reforma Tributária e do ecossistema fiscal brasileiro.</Lead>
        </Intro>

        <Toolbar>
          <TopicBar role="group" aria-label="Filtrar por tema">
            <TopicButton $active={topic === null} onClick={() => { setTopic(null); setPage(1); }} aria-pressed={topic === null}>
              Todos os temas
            </TopicButton>
            {TOPIC_GROUPS.flatMap((group) => group.filters).map((filter) => (
              <TopicButton
                key={filter.label}
                $active={isActive(filter)}
                onClick={() => (filter.refinements && isActive(filter) && topic !== filter.value ? selectTopic(filter.value) : toggleTopic(filter.value))}
                aria-pressed={isActive(filter)}
              >
                {filter.label}
              </TopicButton>
            ))}
          </TopicBar>
          {openFilter?.refinements && (
            <TopicBar role="group" aria-label={`Refinar ${openFilter.label}`}>
              <TopicButton $active={topic === openFilter.value} onClick={() => selectTopic(openFilter.value)} aria-pressed={topic === openFilter.value}>
                Todos os {openFilter.label}
              </TopicButton>
              {openFilter.refinements.map((refinement) => (
                <TopicButton key={refinement.value} $active={topic === refinement.value} onClick={() => selectTopic(refinement.value)} aria-pressed={topic === refinement.value}>
                  {refinement.label}
                </TopicButton>
              ))}
            </TopicBar>
          )}
          {result && !failed && (
            <ResultCount aria-live="polite">
              {result.totalItems} {result.totalItems === 1 ? 'notícia' : 'notícias'}
              {filtering ? ' encontradas' : ' no histórico'}
              {totalPages > 1 ? ` · página ${result.page} de ${totalPages}` : ''}
            </ResultCount>
          )}
        </Toolbar>

        {isLoading && !result ? (
          <Status aria-live="polite">
            {waking
              ? 'O servidor do Radar está acordando, isso pode levar até um minuto...'
              : 'Carregando notícias...'}
          </Status>
        ) : failed ? (
          <Status role="alert">
            <p>As notícias não carregaram agora. O servidor pode estar fora do ar por alguns minutos.</p>
            <RetryButton onClick={() => setReloads((count) => count + 1)}>Tentar de novo</RetryButton>
          </Status>
        ) : items.length === 0 ? (
          <Status>{filtering ? 'Nenhuma notícia encontrada para esse filtro.' : 'Nenhuma notícia encontrada ainda.'}</Status>
        ) : (
          <FadeInWhenVisible delay={0.1}>
            <Grid $columns={3} style={{ opacity: isLoading ? 0.5 : 1 }}>
              {items.map((item) => {
                const agency = newsAgency(item.title, item.source);
                const impacts = newsImpacts(item.topics);
                const official = isOfficialSource(item.url);
                const level = impactLevel(item.topics, official);
                const isNewNote = isNewTechnicalNote(item.title, item.topics, item.publishedAt);
                return (
                  <NewsCard key={item.id} as="a" href={item.url} target="_blank" rel="noopener noreferrer" $glass $highlight={isNewNote}>
                    <CardHeader>
                      {isNewNote && <NewBadge>Nova</NewBadge>}
                      <TypeBadge>{newsType(item.title, item.topics)}</TypeBadge>
                      <SourceBadge $official={official}>{official ? 'Fonte oficial' : 'Imprensa'}</SourceBadge>
                      {agency && <Agency>{agency}</Agency>}
                    </CardHeader>
                    <NewsTitle>{item.title}</NewsTitle>
                    <NewsMeta>
                      {item.source} · Publicado em {formatDate(item.publishedAt)}
                    </NewsMeta>
                    <Topics>
                      {item.topics.map((itemTopic) => (
                        <Tag key={itemTopic}>{itemTopic}</Tag>
                      ))}
                    </Topics>
                    <Impact $level={level}>
                      <strong>
                        {level === 'confirmado'
                          ? '⚠ Impacto técnico confirmado'
                          : level === 'possível'
                            ? '⚠ Possível impacto técnico'
                            : 'ℹ Conteúdo informativo'}
                      </strong>
                      {impacts.length > 0 && (
                        <ul>
                          {impacts.map((impact) => (
                            <li key={impact}>{impact}</li>
                          ))}
                        </ul>
                      )}
                    </Impact>
                    <SourceLink>Ler na fonte ↗</SourceLink>
                  </NewsCard>
                );
              })}
            </Grid>
          </FadeInWhenVisible>
        )}

        {totalPages > 1 && !failed && (
          <Pagination page={page} totalPages={totalPages} label="Páginas do Radar" onPageChange={goToPage} />
        )}
      </Container>
    </RadarSection>
  );
};
