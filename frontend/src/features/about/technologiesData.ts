/** Back-End .NET is the main focus, so its card comes first and stands out. */
export const TECH_CATEGORIES: { category: string; featured?: boolean; techs: string[] }[] = [
  {
    category: 'Backend',
    featured: true,
    techs: ['C#', '.NET', 'ASP.NET Core', 'APIs REST', 'Microsserviços', 'GraphQL', 'SOAP', 'WebSockets', 'Entity Framework Core', 'Dapper', 'JWT', 'Keycloak', 'Node.js'],
  },
  {
    category: 'Frontend',
    techs: ['React', 'Angular', 'TypeScript', 'JavaScript', 'SAP UI5', 'HTML5', 'CSS3', 'Styled-components'],
  },
  {
    category: 'Dados & Infraestrutura',
    techs: ['SQL Server', 'PostgreSQL', 'MySQL', 'SAP HANA', 'Redis', 'Docker', 'Kubernetes', 'CI/CD', 'Microsoft Azure', 'OpenTelemetry', 'Seq'],
  },
  {
    category: 'Mensageria & Arquitetura',
    techs: ['RabbitMQ', 'Arquitetura orientada a eventos', 'Outbox Pattern', 'CQRS', 'Clean Architecture', 'Arquitetura Hexagonal', 'DDD'],
  },
  {
    category: 'Enterprise & Integrações',
    techs: ['SAP Business One', 'SAP ERP', 'SAP DI API', 'SAP UI API', 'SAP MM', 'SAP FI', 'SAP CO', 'SAP PI/PO', 'ABAP', 'Webservices SEFAZ', 'TaxPlus', 'TaxOne', 'Mastersaf', 'Qive'],
  },
  {
    category: 'Inteligência Artificial',
    techs: ['LLMs', 'Agentes de IA', 'Model Context Protocol (MCP)', 'Integração com APIs e ferramentas', 'Claude Code', 'Desenvolvimento assistido por IA'],
  },
];
