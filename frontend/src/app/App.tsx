import React, { useEffect } from "react";
import { ThemeProvider } from "styled-components";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { theme } from "../theme/theme";
import { GlobalStyles } from "../shared/styles/GlobalStyles";
import { ErrorBoundary } from "../shared/components/ErrorBoundary";
import { SkipLink } from "../shared/components/SkipLink";
import { Header } from "../features/navigation/Header";
import { Footer } from "../features/navigation/Footer";
import { Home } from "../pages/Home";
import { scrollToSection } from "../shared/hooks/useSectionNav";

// Needs to be inside <BrowserRouter> to read the current location.
const AppRoutes: React.FC = () => {
  const location = useLocation();

  // Completes the "navigate home, then scroll" half of useSectionNav: the
  // header/footer nav links from a non-home route
  // land here on "/#section" — once Home has mounted, scroll to it.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const id = location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      scrollToSection(id);
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Header />
      <main role="main" id="main-content" style={{ paddingTop: "64px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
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
