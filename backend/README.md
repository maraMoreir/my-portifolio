# Portfolio API (.NET 10)

API do **Radar da Reforma** do portfólio: coleta notícias sobre a reforma
tributária e documentos fiscais (RSS do Google Notícias) e as expõe para o
frontend React em endpoints públicos, só de leitura.

## Endpoints

| Método | Rota | Uso |
|---|---|---|
| GET | `/health` | Liveness para o Render e para o workflow `radar-refresh.yml` |
| GET | `/api/radar?take=N` | Últimas notícias (o workflow usa para acordar a API e disparar a coleta) |
| GET | `/api/radar/search?q=&topic=&page=&pageSize=` | Histórico paginado com filtros (seção Radar do site) |
| GET | `/api/radar/stats` | Indicadores acima da lista (seção Radar do site) |

## Arquitetura

```
src/
 ├── Portfolio.Domain          # Entidades, zero dependências externas
 ├── Portfolio.Application     # Casos de uso do Radar (RadarService), DTOs, interfaces (ports)
 ├── Portfolio.Infrastructure  # EF Core + PostgreSQL, cliente RSS, worker de coleta
 └── Portfolio.Api             # Controllers, Program.cs, middleware
tests/
 ├── Portfolio.UnitTests        # Domain + Application, sem banco
 └── Portfolio.IntegrationTests # HTTP real via WebApplicationFactory + SQLite em memória
```

Regra de dependência: `Api`/`Infrastructure` → `Application` → `Domain`.

O banco ainda tem as tabelas do antigo blog (`Posts`, `Tags`, `PostTags`,
`RefreshTokens` e as tabelas do ASP.NET Core Identity). Os endpoints de login
e de posts foram removidos, mas as entidades e o `AppDbContext` continuam
iguais para não gerar uma migration que apague esses dados.

## Configuração local

Nada de segredo fica em `appsettings*.json`. Configure via
`dotnet user-secrets` (dentro de `src/Portfolio.Api`):

```bash
cd src/Portfolio.Api
# Postgres local via Docker:
# docker run -d --name portfolio-postgres -e POSTGRES_PASSWORD=devpassword -e POSTGRES_DB=portfoliodb -p 55432:5432 postgres:16-alpine
dotnet user-secrets set "ConnectionStrings:Default" "Host=localhost;Port=55432;Database=portfoliodb;Username=postgres;Password=devpassword"
```

Em produção a connection string vem da variável `ConnectionStrings__Default`.

## Rodando localmente

```bash
dotnet run --project src/Portfolio.Api --launch-profile https
```

Migrations rodam automaticamente em `Development`. Em produção só rodam com
`RunMigrationsOnStartup=true` (desligue depois do deploy que precisar).

## Testes

```bash
dotnet test
```

## Deploy (Render)

O backend roda via Docker (`backend/Dockerfile`), com **Root Directory**
`backend` e **Runtime** `Docker`. Variáveis de ambiente:

| Variável | Valor |
|---|---|
| `ConnectionStrings__Default` | Connection string do Postgres no formato `Host=...;Port=5432;Database=...;Username=...;Password=...;SSL Mode=Require` |
| `Cors__AllowedOrigins__0` | URL de produção do frontend no Vercel |
| `RunMigrationsOnStartup` | `true` só no deploy que trouxer migration nova |
| `ASPNETCORE_ENVIRONMENT` | `Production` (padrão do Dockerfile) |

As variáveis `Jwt__*` e `AdminUser__*` não são mais lidas e podem ser
apagadas do Render.

No Vercel, `VITE_API_BASE_URL` aponta para `https://<seu-app>.onrender.com/api`
(lida só no build).

O Render termina TLS e encaminha HTTP para o container; o `Program.cs` trata
os headers `X-Forwarded-*` (`UseForwardedHeaders`).
