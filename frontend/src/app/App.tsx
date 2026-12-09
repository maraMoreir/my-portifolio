import React, { useEffect } from "react";
import { ThemeProvider } from "styled-components";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { theme } from "../theme/theme";
import { GlobalStyles } from "../shared/styles/GlobalStyles";
import { ErrorBoundary } from "../shared/components/ErrorBoundary";
import { SkipLink } from "../shared/components/SkipLink";
import { StarField } from "../shared/components/StarField";
import { BackToTop } from "../shared/components/BackToTop";
import { Header } from "../features/navigation/Header";
import { Footer } from "../features/navigation/Footer";
import { HomePage } from "../pages/HomePage";
import { NewsArticlePage } from "../pages/NewsArticlePage";
import { scrollToSection, sectionForHash } from "../shared/hooks/useSectionNav";

// Needs to be inside <BrowserRouter> to read the current location.
const AppRoutes: React.FC = () => {
  const location = useLocation();

  // Scrolls to the section in the URL (/#sobre, /#novidades...): after a menu
  // click, on the browser's back/forward and when the page opens with a hash.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const id = sectionForHash(location.hash);
    const frame = requestAnimationFrame(() => {
      scrollToSection(id);
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <>
      <StarField />
      <Header />
      <main role="main" id="main-content" style={{ paddingTop: "64px" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/novidades/:id" element={<NewsArticlePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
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
