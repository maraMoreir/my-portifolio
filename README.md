# Portfólio <span title="EmDesenvolvimento"><img height="32" src="https://img.shields.io/badge/-EM%20DESENVOLVIMENTO-brightgreen"/></span>

Portfólio profissional moderno e escalável, focado em engenharia de software, arquitetura e integrações corporativas. Frontend em React/TypeScript desacoplado de um backend em ASP.NET Core (.NET 10).

## 🚀 Stack

**Frontend** (`/`)
- React 19 + TypeScript (strict) + Vite
- Styled-components (tematização) + Framer Motion (animações)
- React Router (página única com navegação por âncoras)
- Vitest + Testing Library

**Backend** (`/backend`) — veja [backend/README.md](backend/README.md)
- ASP.NET Core (.NET 10), EF Core + PostgreSQL
- ASP.NET Core Identity + JWT (access token) + refresh token rotativo em cookie HttpOnly
- xUnit (unitários + integração via `WebApplicationFactory`)

## 🏗️ Arquitetura

```
src/
 ├── app/            # App.tsx: providers, roteamento
 ├── pages/          # Home (página única)
 ├── features/       # UI por domínio (about, navigation, novidades, projects, radar)
 ├── services/       # Camada HTTP única — nenhum componente chama fetch diretamente
 ├── shared/         # Componentes, animações, hooks e utilitários reaproveitáveis
 ├── config/         # Acesso tipado a variáveis de ambiente
 └── theme/          # Design tokens
```

Fluxo de dados: `Componente → Service → HTTP client → API .NET`.

## 📰 Novidades e Radar da Reforma

- **Novidades** é estática: os resumos ficam em `src/features/novidades/novidadesData.ts`, cada um com a fonte oficial no fim.
- **Radar da Reforma** lê a API (`/api/radar/search` e `/api/radar/stats`). Sem `VITE_API_BASE_URL` (ver `.env.example`) a seção não aparece.
- A API ainda tem os endpoints de login e posts do antigo blog; o site não os usa mais.

## 📦 Instalação e desenvolvimento

```bash
# Frontend
npm install
npm run dev              # http://localhost:5173
npm run build             # type-check + build de produção
npm run lint
npm run test               # Vitest
npm run test:watch

# Backend (veja backend/README.md para configuração de secrets/banco)
cd backend
dotnet run --project src/Portfolio.Api --launch-profile https
dotnet test
```

## 🌐 Seções

1. **Sobre** — apresentação profissional
2. **Radar da Reforma** — notícias sobre a reforma tributária e documentos fiscais
3. **Novidades** — resumos das tecnologias, com fonte oficial
4. **Tecnologias** — stack por categoria, Fiscal & ERP e Engenharia
5. **Projetos**
6. **Contato** (rodapé)

## ♿ Acessibilidade

- Navegação por teclado, skip links, ARIA labels, alto contraste, semântica HTML correta

## 🚀 Performance

- Code splitting do elemento 3D do Hero (carregado sob demanda)
- Suspense boundaries

## 🔒 Segurança

- Headers básicos (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) tanto no frontend (`vercel.json`) quanto na API
- Nenhum segredo no código-fonte — variáveis de ambiente/`.env.example` no frontend, `dotnet user-secrets`/variáveis de ambiente no backend
- Detalhes de CORS e rate limiting da API em [backend/README.md](backend/README.md)

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.
