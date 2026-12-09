import React, { lazy, Suspense, useEffect } from "react";
import { ThemeProvider } from "styled-components";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { theme } from "../theme/theme";
import { GlobalStyles } from "../shared/styles/GlobalStyles";
import { ErrorBoundary } from "../shared/components/ErrorBoundary";
import { SkipLink } from "../shared/components/SkipLink";
import { StarField } from "../shared/components/StarField";
import { BackToTop } from "../shared/components/BackToTop";
import { Analytics } from "@vercel/analytics/react";

// The article page (/novidades/:id) only downloads when an article is opened.
const NewsArticlePage = lazy(() =>
  import("../pages/NewsArticlePage").then((module) => ({ default: module.NewsArticlePage })),
);
import { Header } from "../features/navigation/Header";
import { Footer } from "../features/navigation/Footer";
import { HomePage } from "../pages/HomePage";
import { scrollToSection, sectionForHash } from "../shared/hooks/useSectionNav";

// Needs to be inside <BrowserRouter> to read the current location.
const AppRoutes: React.FC = () => {
  const location = useLocation();

  // Scrolls to the section in the URL (/#sobre, /#novidades...): after a menu
  // click, on the browser's back/forward and when the page opens with a hash.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const id = sectionForHash(location.hash);
    // A section loaded on demand (the Radar) may not be on the page yet:
    // waits for it for up to 3 seconds before scrolling.
    let tries = 0;
    let timer = 0;
    const frame = requestAnimationFrame(function attempt() {
      if (id === "hero" || document.getElementById(id) || tries >= 30) {
        scrollToSection(id);
        return;
      }
      tries += 1;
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
      <main role="main" id="main-content" style={{ paddingTop: "64px" }}>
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
      {/* Cookie-free visit counts; shows data once Analytics is on in Vercel. */}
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
          <SkipLink href="#main-content">
            Pular para o conteúdo principal
          </SkipLink>
          <AppRoutes />
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
