import React, { lazy, Suspense, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { theme } from '../theme/theme';
import { GlobalStyles } from '../shared/styles/GlobalStyles';
import { ErrorBoundary } from '../shared/components/ErrorBoundary';
import { SkipLink } from '../shared/components/SkipLink';
import { StarField } from '../shared/components/StarField';
import { BackToTop } from '../shared/components/BackToTop';
import { Analytics } from '@vercel/analytics/react';

import { Header } from '../features/navigation/Header';
import { Footer } from '../features/navigation/Footer';
import { HomePage } from '../pages/HomePage';
import { scrollToSection, sectionForHash } from '../shared/hooks/useSectionNav';

const NewsArticlePage = lazy(() =>
  import('../pages/NewsArticlePage').then((module) => ({ default: module.NewsArticlePage })),
);

const AppRoutes: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return;

    const sectionId = sectionForHash(location.hash);
    let attempts = 0;
    let timer = 0;
    const frame = requestAnimationFrame(function attempt() {
      if (sectionId === 'hero' || document.getElementById(sectionId) || attempts >= 30) {
        scrollToSection(sectionId);
        return;
      }
      attempts += 1;
      timer = window.setTimeout(attempt, 100);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [location.pathname, location.hash]);

  return (
    <>
      <StarField />
      <Header />
      <main role="main" id="main-content" style={{ paddingTop: '64px' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/novidades/:id"
            element={
              <Suspense fallback={null}>
                <NewsArticlePage />
              </Suspense>
            }
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      <Analytics />
    </>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <GlobalStyles />
          <SkipLink href="#main-content">Pular para o conteúdo principal</SkipLink>
          <AppRoutes />
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
