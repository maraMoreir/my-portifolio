import React from "react";
import styled from "styled-components";
import { ArrowLeftRight, Building2, Puzzle, Receipt } from "lucide-react";
import { IconTile } from "../../shared/components/IconTile";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const FiscalContainer = styled(Section)``;


const FeatureIcon = styled(IconTile)`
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
    icon: Receipt,
    name: "Documentos Fiscais Eletrônicos",
    description:
      "Desenvolvimento e evolução de soluções para emissão, recepção, consulta e processamento de documentos fiscais eletrônicos, incluindo NF-e, NFS-e, CT-e, MDF-e, GNRE e outros documentos fiscais. Integração e ingestão de XML por NSU, e-mail, importação manual e provedores externos.",
  },
  {
    icon: Puzzle,
    name: "SAP Business One",
    description:
      "Desenvolvimento e manutenção de add-ons e integrações para SAP Business One, envolvendo processos fiscais e comunicação entre sistemas por meio de SAP DI API, UI API e SAP HANA.",
  },
  {
    icon: Building2,
    name: "SAP ERP",
    description:
      "Desenvolvimento e manutenção de integrações via SOAP com sistemas SAP ERP, envolvendo diferentes módulos e processos de negócio, como FI (Financeiro), CO (Controladoria), MM (Materiais) e outros. Atuação em conjunto com equipes funcionais e técnicas, incluindo PI/PO e ABAP, atendendo demandas de integração relacionadas a processos financeiros, contábeis, logísticos, suprimentos e faturamento.",
  },
  {
    icon: ArrowLeftRight,
    name: "Plataformas Fiscais",
    description:
      "Integração e evolução de plataformas fiscais, como TaxPlus e TaxOne, incluindo processos de migração do Mastersaf DW (Thomson Reuters) para TaxOne, mantendo a comunicação com SAP e demais sistemas corporativos.",
  },
];

export const Fiscal: React.FC = () => (
  <FiscalContainer id="fiscal">
    <Container>
      <SectionTitle>Fiscal & ERP</SectionTitle>
      <FadeInWhenVisible delay={0.2}>
        <Grid $columns={2}>
          {items.map((item) => (
            <Card key={item.name} $glass>
              <FeatureIcon icon={item.icon} />
              <FeatureTitle>{item.name}</FeatureTitle>
              <FeatureDescription>{item.description}</FeatureDescription>
            </Card>
          ))}
        </Grid>
      </FadeInWhenVisible>
    </Container>
  </FiscalContainer>
);
