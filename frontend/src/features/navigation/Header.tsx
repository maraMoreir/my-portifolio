import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useSectionNav } from "../../shared/hooks/useSectionNav";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Sobre", href: "#hero" },
  { label: "Radar da Reforma", href: "#radar" },
  { label: "Blog", href: "#news" },
  { label: "Tecnologias", href: "#technologies" },
  { label: "Projetos", href: "#projects" },
  { label: "Contato", href: "#footer" },
];

// Page section id -> menu item it highlights. Fiscal & ERP and Engenharia
// are part of "Tecnologias", so they keep that item lit.
const SECTION_IDS: Record<string, string> = {
  hero: "hero",
  radar: "radar",
  news: "news",
  technologies: "technologies",
  fiscal: "technologies",
  engineering: "technologies",
  projects: "projects",
  footer: "footer",
};

// Transparent over the black hole at the top of the page; gets the dark
// glass background as soon as the visitor scrolls.
const HeaderWrapper = styled(motion.header)<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${({ $scrolled }) => ($scrolled ? 'rgba(5, 1, 15, 0.75)' : 'transparent')};
  backdrop-filter: ${({ $scrolled }) => ($scrolled ? 'blur(16px)' : 'none')};
  -webkit-backdrop-filter: ${({ $scrolled }) => ($scrolled ? 'blur(16px)' : 'none')};
  border-bottom: 1px solid
    ${({ $scrolled }) => ($scrolled ? 'rgba(123, 44, 255, 0.15)' : 'transparent')};
  box-shadow: ${({ $scrolled }) => ($scrolled ? '0 8px 30px rgba(0, 0, 0, 0.35)' : 'none')};
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
`;

const HeaderInner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.lg};
  height: 64px;
  display: flex;
  align-items: center;
  /* No name on the left: the menu sits in the middle (hamburger on the right on small screens). */
  justify-content: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    justify-content: flex-end;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  white-space: nowrap;

  /* Com 9 itens o menu não cabe em telas médias: abaixo de 1024px usa o
     menu hambúrguer. */
  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

const NavItem = styled.a<{ $active?: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 500;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.glow : theme.colors.textSecondary};
  text-decoration: none;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  transition:
    color ${({ theme }) => theme.transition.fast},
    background ${({ theme }) => theme.transition.fast};
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: ${({ $active }) => ($active ? "100%" : "0")};
    height: 2px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.primary},
      ${({ theme }) => theme.colors.secondary}
    );
    box-shadow: 0 0 10px rgba(123, 44, 255, 0.8);
    border-radius: 1px;
    transition: width ${({ theme }) => theme.transition.fast};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: rgba(123, 44, 255, 0.1);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
  }
`;

const HamburgerButton = styled.button`
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.text};
  transition: background ${({ theme }) => theme.transition.fast};

  &:hover {
    background: rgba(123, 44, 255, 0.1);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
  }
`;

const Bar = styled.span<{ $open: boolean; $index: number }>`
  display: block;
  width: 22px;
  height: 2px;
  background: ${({ theme }) => theme.colors.text};
  border-radius: 2px;
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;

  ${({ $open, $index }) =>
    $open &&
    $index === 0 &&
    `
    transform: translateY(7px) rotate(45deg);
  `}

  ${({ $open, $index }) =>
    $open &&
    $index === 1 &&
    `
    opacity: 0;
  `}

  ${({ $open, $index }) =>
    $open &&
    $index === 2 &&
    `
    transform: translateY(-7px) rotate(-45deg);
  `}
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  background: rgba(5, 1, 15, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(123, 44, 255, 0.15);
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  z-index: 999;
`;

const MobileNavItem = styled.a<{ $active?: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: 500;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.glow : theme.colors.textSecondary};
  text-decoration: none;
  /* At least 48px tall: easy to hit with a thumb. */
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radius.sm};
  transition:
    color ${({ theme }) => theme.transition.fast},
    background ${({ theme }) => theme.transition.fast};
  background: ${({ $active }) =>
    $active ? "rgba(123, 44, 255, 0.15)" : "transparent"};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: rgba(123, 44, 255, 0.1);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

export const Header: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const handleNavClick = useSectionNav();
  const { pathname } = useLocation();
  // On an article page (/novidades/:id) the menu marks Blog.
  const currentSection = pathname.startsWith("/novidades/") ? "news" : activeSection;

  useEffect(() => {
    const sectionMap = new Map<Element, string>();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = sectionMap.get(visible[0].target);
          if (id) setActiveSection(id);
        }
      },
      { threshold: 0.3, rootMargin: "-64px 0px 0px 0px" },
    );
    observerRef.current = observer;

    // Observes every section on the page, including ones that load later
    // (the Radar is loaded on demand), and ones that replace a placeholder.
    const observeSections = () => {
      Object.entries(SECTION_IDS).forEach(([sectionId, navId]) => {
        const el = document.getElementById(sectionId);
        if (el && !sectionMap.has(el)) {
          sectionMap.set(el, navId);
          observer.observe(el);
        }
      });
    };
    observeSections();

    const main = document.getElementById("main-content");
    const mutations = main ? new MutationObserver(observeSections) : null;
    if (main) mutations?.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations?.disconnect();
    };
    // Re-observes when the route changes, since the sections mount again.
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Closes the mobile menu on a tap/click outside it or on Escape.
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (headerRef.current?.contains(target) || mobileMenuRef.current?.contains(target)) return;
      setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <HeaderWrapper
        ref={headerRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        role="banner"
        $scrolled={scrolled || menuOpen || pathname !== "/"}
      >
        <HeaderInner>

          <Nav aria-label="Navegação principal">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              return (
                <NavItem
                  key={link.href}
                  href={link.href}
                  $active={currentSection === id}
                  aria-current={currentSection === id ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </NavItem>
              );
            })}
          </Nav>

          <HamburgerButton
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Bar $open={menuOpen} $index={0} />
            <Bar $open={menuOpen} $index={1} />
            <Bar $open={menuOpen} $index={2} />
          </HamburgerButton>
        </HeaderInner>
      </HeaderWrapper>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            ref={mobileMenuRef}
            id="mobile-menu"
            role="navigation"
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              return (
                <MobileNavItem
                  key={link.href}
                  href={link.href}
                  $active={currentSection === id}
                  aria-current={currentSection === id ? "page" : undefined}
                  onClick={(e) =>
                    handleNavClick(e, link.href, () => setMenuOpen(false))
                  }
                >
                  {link.label}
                </MobileNavItem>
              );
            })}
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  );
};
