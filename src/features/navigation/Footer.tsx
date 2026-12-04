import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { useSectionNav } from "../../shared/hooks/useSectionNav";

const FooterWrapper = styled.footer`
  background: rgba(5, 1, 15, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1px solid rgba(123, 44, 255, 0.2);
  padding: ${({ theme }) => theme.spacing.xl} 0
    ${({ theme }) => theme.spacing.lg};
`;

const FooterInner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xl};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const FooterSection = styled(motion.div)``;

const FooterTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.glow};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const BrandName = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: 700;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.text},
    ${({ theme }) => theme.colors.glow}
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const BrandTagline = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const ContactList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const ContactItem = styled.li``;

const ContactLink = styled.a`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  transition: color ${({ theme }) => theme.transition.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.glow};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radius.sm};
  }
`;

const IconWrapper = styled.span`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const NavList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const NavItem = styled.li``;

const NavLink = styled.a`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  transition: color ${({ theme }) => theme.transition.fast};
  padding: 2px 0;
  display: inline-block;

  &:hover {
    color: ${({ theme }) => theme.colors.glow};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radius.sm};
  }
`;

const Divider = styled.div`
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(123, 44, 255, 0.4),
    transparent
  );
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const FooterBottom = styled.div`
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const NAV_LINKS = [
  { label: "Início", href: "#hero" },
  { label: "Tecnologias", href: "#technologies" },
  { label: "Fiscal & ERP", href: "#fiscal" },
  { label: "Engenharia", href: "#engineering" },
  { label: "Projetos", href: "#projects" },
  { label: "IA Aplicada", href: "#ai" },
  { label: "Blog", href: "#blog" },
];


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const Footer: React.FC = () => {
  const handleNavClick = useSectionNav();

  return (
    <FooterWrapper id="footer" aria-label="Rodapé">
      <FooterInner>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <FooterGrid>
            {/* Brand */}
            <FooterSection variants={itemVariants}>
              <BrandName>Silmara M.</BrandName>
              <BrandTagline>Desenvolvedora de Software .NET</BrandTagline>
            </FooterSection>

            {/* Contact */}
            <FooterSection variants={itemVariants}>
              <FooterTitle>Contato</FooterTitle>
              <ContactList>
                <ContactItem>
                  <ContactLink
                    href="https://www.linkedin.com/in/silmaraa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Perfil do LinkedIn de Mara Moreira (abre em nova aba)"
                  >
                    <IconWrapper aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </IconWrapper>
                    LinkedIn
                  </ContactLink>
                </ContactItem>
                <ContactItem>
                  <ContactLink
                    href="https://github.com/maraMoreir"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Perfil do GitHub de Mara Moreira (abre em nova aba)"
                  >
                    <IconWrapper aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </IconWrapper>
                    GitHub
                  </ContactLink>
                </ContactItem>
                <ContactItem>
                  <ContactLink
                    href="https://discord.com/users/1001594332802973716"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Perfil do Discord de Mara Moreira (abre em nova aba)"
                  >
                    <IconWrapper aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                      </svg>
                    </IconWrapper>
                    Discord
                  </ContactLink>
                </ContactItem>
              </ContactList>
            </FooterSection>

            {/* Quick Navigation */}
            <FooterSection variants={itemVariants}>
              <FooterTitle>Navegação</FooterTitle>
              <NavList>
                {NAV_LINKS.map((link) => (
                  <NavItem key={link.href}>
                    <NavLink
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      {link.label}
                    </NavLink>
                  </NavItem>
                ))}
              </NavList>
            </FooterSection>
          </FooterGrid>
        </motion.div>

        <Divider />

        <FooterBottom>
          © 2026 Silmara M. - Construído com .NET, React/TypeScript, PostgreSQL
          &amp; muito carinho ❤️
        </FooterBottom>
      </FooterInner>
    </FooterWrapper>
  );
};
