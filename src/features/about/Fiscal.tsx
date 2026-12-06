import React from "react";
import styled from "styled-components";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const FiscalContainer = styled(Section)``;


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
      "Atuação em processos de emissão, recepção, consulta e processamento de documentos fiscais eletrônicos, incluindo NF-e, NFS-e, CT-e, MDF-e, DF-e e GNRE. Integração e ingestão de XML por NSU, e-mail, importação manual e provedores externos.",
  },
  {
    icon: "🔗",
    name: "SAP Business One",
    description:
      "Integração entre add-ons e plataformas cloud, envolvendo o ciclo de processamento de documentos fiscais, com utilização de SAP DI API, UI API, SAP UI5 e SAP HANA.",
  },
  {
    icon: "🏭",
    name: "SAP ERP",
    description:
      "Integrações via SOAP com sistemas SAP, em colaboração com equipes de MM, PI/PO e ABAP, envolvendo processos de logística, suprimentos e faturamento.",
  },
  {
    icon: "🔄",
    name: "Plataformas Fiscais",
    description:
      "Atuação em integrações e evolução de plataformas fiscais, incluindo migração do Mastersaf DW (Thomson Reuters) para TaxOne, preservando a comunicação com SAP e demais sistemas corporativos.",
  },
];

export const Fiscal: React.FC = () => (
  <FiscalContainer id="fiscal">
    <Container>
      <SectionTitle>Especialidades em Fiscal & ERP</SectionTitle>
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
