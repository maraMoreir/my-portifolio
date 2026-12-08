# Portfólio: frontend

Site do portfólio em React 19 + TypeScript + Vite, publicado na Vercel. É uma página única com navegação por âncoras.

## 🌐 Seções

1. **Sobre**: apresentação profissional
2. **Radar da Reforma**: notícias sobre a reforma tributária e documentos fiscais, lidas da API
3. **Novidades**: resumos das tecnologias, com a fonte oficial no fim
4. **Tecnologias**: stack por categoria, Fiscal & ERP e Engenharia
5. **Projetos**
6. **Contato** (rodapé)

## 🏗️ Arquitetura

```
src/
 ├── app/            # App.tsx: providers e roteamento
 ├── pages/          # Uma página por rota (HomePage, NewsArticlePage), que só monta as features
 ├── features/       # UI por domínio (about, navigation, news, projects, radar)
 ├── services/       # Camada HTTP única: nenhum componente chama fetch diretamente
 ├── shared/         # Componentes, animações, hooks e utilitários reaproveitáveis
 ├── config/         # Acesso tipado a variáveis de ambiente
 └── theme/          # Design tokens
```

Fluxo de dados: `Componente → Service → HTTP client → API .NET`.

- Nomes no código (pastas, arquivos, componentes, variáveis) ficam em inglês; o texto do site e os endereços que o visitante vê (`/#novidades`, `/novidades/:id`) ficam em português.
- **Novidades** (`src/features/news`) é estática: o resumo e o artigo de cada item ficam em `newsData.ts`, e cada item abre em `/novidades/:id`. Os tópicos usam os mesmos nomes de `src/features/about/technologiesData.ts` (um teste confere).
- **Radar da Reforma** lê `/api/radar/search` e `/api/radar/stats`. Sem `VITE_API_BASE_URL` (ver `.env.example`) a seção não aparece.

## 📦 Comandos

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + build de produção
npm run lint
npm run test         # Vitest
npm run test:watch
```

## 🚀 Deploy (Vercel)

- **Root Directory**: `frontend` (Settings → Build and Deployment)
- **Framework**: Vite; build e rewrites em `vercel.json`
- **Variável**: `VITE_API_BASE_URL=https://<api>.onrender.com/api` (lida só no build)

## ♿ Acessibilidade e performance

- Navegação por teclado, skip link, ARIA labels e HTML semântico
- O elemento 3D do Hero é carregado sob demanda (lazy + Suspense)

## 🔒 Segurança

- Headers `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` e `Permissions-Policy` em `vercel.json`
- Nenhum segredo no código: só variáveis `VITE_*`, que já são públicas no build
