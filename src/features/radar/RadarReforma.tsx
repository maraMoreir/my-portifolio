import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { env } from '../../config/env';
import { Input } from '../../shared/components/Form';
import { searchRadarNews, type RadarPage } from '../../services/radarService';
import { PAGE_SIZE, RADAR_TOPICS, pageList } from './radarUtils';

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

const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const SearchInput = styled(Input)`
  max-width: 520px;
  width: 100%;
  margin: 0 auto;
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

const Pagination = styled.nav`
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

const ResultCount = styled.p`
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/**
 * "Radar da Reforma": news about the tax reform (IBS, CBS, ISS) and its fiscal
 * documents (NF-e, CT-e, BP-e, DC-e, Notas Técnicas...). The API keeps the whole
 * history; here it's paged, searchable by text and filterable by topic. Only
 * headline, source and date are shown, linking to the original article.
 * Hidden when no API is configured.
 */
export const RadarReforma: React.FC = () => {
  // Each response is tagged with the request it answers, so "loading" is simply
  // "the latest response isn't for the current request" (no setState in the effect body).
  const [response, setResponse] = useState<{ key: string; data: RadarPage | null; failed: boolean } | null>(null);
  const [searchText, setSearchText] = useState('');
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const isFirstLoad = useRef(true);

  // Debounce typing so every keystroke doesn't hit the API.
  useEffect(() => {
    const id = setTimeout(() => {
      setQuery(searchText);
      setPage(1);
    }, 400);
    return () => clearTimeout(id);
  }, [searchText]);

  const requestKey = JSON.stringify([query, topic, page]);

  useEffect(() => {
    if (!env.hasApi) return;
    let cancelled = false;

    searchRadarNews({ q: query, topic: topic ?? undefined, page, pageSize: PAGE_SIZE })
      .then((data) => {
        if (!cancelled) setResponse({ key: requestKey, data, failed: false });
      })
      .catch((err) => {
        console.error('Failed to load radar news:', err);
        if (!cancelled) setResponse((prev) => ({ key: requestKey, data: prev?.data ?? null, failed: true }));
      });

    return () => {
      cancelled = true;
    };
  }, [query, topic, page, requestKey]);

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
    setTopic((prev) => (prev === value ? null : value));
    setPage(1);
  };

  if (!env.hasApi) return null;

  const items = result?.items ?? [];
  const totalPages = result?.totalPages ?? 0;
  const filtering = Boolean(query.trim() || topic);

  return (
    <RadarSection id="radar" ref={sectionRef}>
      <Container>
        <SectionTitle>Radar da Reforma</SectionTitle>
        <Intro>
          Novidades da Reforma Tributária: IBS, CBS, ISS e os documentos fiscais NF-e, NFC-e,
          NFS-e, CT-e, MDF-e, GNRE, BP-e (TM e TA), NFCom, DC-e e Notas Técnicas. Atualizado
          automaticamente.
        </Intro>

        <Toolbar>
          <SearchInput
            type="search"
            placeholder="Buscar notícia ou fonte (ex.: NFS-e, split payment, Contábeis)"
            aria-label="Buscar notícias do Radar"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <TopicBar role="group" aria-label="Filtrar por tema">
            <TopicButton $active={topic === null} onClick={() => { setTopic(null); setPage(1); }} aria-pressed={topic === null}>
              Todos
            </TopicButton>
            {RADAR_TOPICS.map((value) => (
              <TopicButton key={value} $active={topic === value} onClick={() => toggleTopic(value)} aria-pressed={topic === value}>
                {value}
              </TopicButton>
            ))}
          </TopicBar>
          {result && !failed && (
            <ResultCount aria-live="polite">
              {result.totalItems} {result.totalItems === 1 ? 'notícia' : 'notícias'}
              {filtering ? ' encontradas' : ' no histórico'}
              {totalPages > 1 ? ` · página ${result.page} de ${totalPages}` : ''}
            </ResultCount>
          )}
        </Toolbar>

        {isLoading && !result ? (
          <Status>Carregando notícias...</Status>
        ) : failed ? (
          <Status role="alert">Não foi possível carregar as notícias agora. Tente novamente mais tarde.</Status>
        ) : items.length === 0 ? (
          <Status>{filtering ? 'Nenhuma notícia encontrada para esse filtro.' : 'Nenhuma notícia encontrada ainda.'}</Status>
        ) : (
          <FadeInWhenVisible delay={0.1}>
            <Grid $columns={3} style={{ opacity: isLoading ? 0.5 : 1 }}>
              {items.map((item) => (
                <NewsCard key={item.id} as="a" href={item.url} target="_blank" rel="noopener noreferrer" $glass>
                  <NewsMeta>
                    {item.source} · {formatDate(item.publishedAt)}
                  </NewsMeta>
                  <NewsTitle>{item.title}</NewsTitle>
                  <Topics>
                    {item.topics.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </Topics>
                </NewsCard>
              ))}
            </Grid>
          </FadeInWhenVisible>
        )}

        {totalPages > 1 && !failed && (
          <Pagination aria-label="Páginas do Radar">
            <PageButton onClick={() => goToPage(page - 1)} disabled={page <= 1} aria-label="Página anterior">
              ‹
            </PageButton>
            {pageList(page, totalPages).map((p, i) =>
              p === null ? (
                <Ellipsis key={`gap-${i}`}>…</Ellipsis>
              ) : (
                <PageButton key={p} $active={p === page} onClick={() => goToPage(p)} aria-current={p === page ? 'page' : undefined}>
                  {p}
                </PageButton>
              ),
            )}
            <PageButton onClick={() => goToPage(page + 1)} disabled={page >= totalPages} aria-label="Próxima página">
              ›
            </PageButton>
          </Pagination>
        )}
      </Container>
    </RadarSection>
  );
};
