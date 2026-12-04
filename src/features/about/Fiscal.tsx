import React from "react";
import styled from "styled-components";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const FiscalContainer = styled(Section)``;

const Intro = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  line-height: 1.7;
  max-width: 800px;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const FeatureIcon = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const FeatureTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.text};
`;

const FeatureDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const items = [
  {
    icon: "🧾",
    name: "Documentos Fiscais Eletrônicos",
    description:
      "Envio, recepção, consulta e processamento de NF-e, NFS-e, CT-e, MDF-e, DF-e e GNRE, com ingestão de XML por NSU, e-mail, importação manual e provedores externos.",
  },
  {
    icon: "📜",
    name: "Reforma Tributária",
    description:
      "Implementação dos requisitos das Notas Técnicas: novos grupos, campos, validações e regras exigidas.",
  },
  {
    icon: "🏛️",
    name: "Módulo GNRE em .NET 8",
    description:
      "Reestruturação arquitetural e migração de componentes legados, com as regras de negócio centralizadas na camada de domínio.",
  },
  {
    icon: "🔗",
    name: "SAP Business One",
    description:
      "Integração entre add-on e cloud para o ciclo dos documentos eletrônicos, com DI API, UI API, SAP UI5 e SAP HANA.",
  },
  {
    icon: "🏭",
    name: "SAP ERP",
    description:
      "Integrações via SOAP junto às equipes SAP MM, PI/PO e ABAP, em processos de logística, suprimentos e faturamento.",
  },
  {
    icon: "🔄",
    name: "Plataformas Fiscais",
    description:
      "Migração do Mastersaf DW (Thomson Reuters) para o TaxOne, mantendo as integrações fiscais com SAP e sistemas corporativos.",
  },
];

export const Fiscal: React.FC = () => (
  <FiscalContainer id="fiscal">
    <Container>
      <SectionTitle>Documentos Fiscais & ERP</SectionTitle>
      <Intro>
        Desde 2020 trabalho com plataformas que processam e integram documentos
        fiscais eletrônicos entre SAP, serviços cloud e sistemas corporativos.
      </Intro>
      <FadeInWhenVisible delay={0.2}>
        <Grid $columns={2}>
          {items.map((item) => (
            <Card key={item.name} $glass>
              <FeatureIcon>{item.icon}</FeatureIcon>
              <FeatureTitle>{item.name}</FeatureTitle>
              <FeatureDescription>{item.description}</FeatureDescription>
            </Card>
          ))}
        </Grid>
      </FadeInWhenVisible>
    </Container>
  </FiscalContainer>
);
