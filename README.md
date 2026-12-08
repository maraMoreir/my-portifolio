# Portfólio <span title="EmDesenvolvimento"><img height="32" src="https://img.shields.io/badge/-EM%20DESENVOLVIMENTO-brightgreen"/></span>

Portfólio profissional focado em engenharia de software, arquitetura e integrações corporativas. O site é um front-end React/TypeScript, e a seção Radar da Reforma lê uma API em ASP.NET Core (.NET 10).

## 📁 Estrutura

```
frontend/   # Site em React 19 + TypeScript + Vite (deploy na Vercel)
backend/    # API do Radar da Reforma em .NET 10 + PostgreSQL (deploy no Render)
.github/    # Workflow que acorda a API 3x por dia para atualizar o Radar
```

Cada pasta tem o seu README com os detalhes:

- [frontend/README.md](frontend/README.md): seções do site, arquitetura, comandos e deploy na Vercel
- [backend/README.md](backend/README.md): endpoints, arquitetura, configuração e deploy no Render

## 🚀 Stack

**Frontend**
- React 19 + TypeScript (strict) + Vite
- Styled-components + Framer Motion
- Vitest + Testing Library

**Backend**
- ASP.NET Core (.NET 10), EF Core + PostgreSQL
- Coleta de notícias por RSS com um worker em segundo plano
- xUnit (unitários + integração via `WebApplicationFactory`)

## 📦 Começando

```bash
# Frontend
cd frontend
npm install
npm run dev               # http://localhost:5173

# Backend (configuração do banco em backend/README.md)
cd backend
dotnet run --project src/Portfolio.Api --launch-profile https
```

## 🌐 Deploy

| Parte | Onde | Configuração |
|---|---|---|
| Frontend | Vercel | Root Directory = `frontend`; variável `VITE_API_BASE_URL` |
| Backend | Render (Docker) | Root Directory = `backend`; variáveis em [backend/README.md](backend/README.md#deploy-render) |

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.
