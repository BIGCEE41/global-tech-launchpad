# Architecture — Global Tech Launchpad

## Overview

```
                 ┌──────────────────────┐
  Learner ──────►│  apps/web (Next.js)  │──┐
  Admin ────────►│  React + TypeScript  │  │ HTTPS / fetch
                 │  Tailwind + Motion   │  │
                 └──────────────────────┘  │
                                           ▼
                 ┌──────────────────────────────────────┐
                 │  apps/api (FastAPI, Python)          │
                 │  /auth /paths /progress /certificates │
                 │  /payments /admin                    │
                 └──────────────────────────────────────┘
                       │                  │
              SQLAlchemy│                  │ Stripe API
                       ▼                  ▼
             ┌───────────────┐   ┌─────────────────┐
             │  PostgreSQL   │   │  Stripe (test)  │
             │  users, paths │   │  Checkout +     │
             │  enrollments, │   │  webhooks       │
             │  certificates │   └─────────────────┘
             │  payments     │
             └───────────────┘
```

## Pieces

| Piece | Tech | Notes |
|-------|------|-------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion | App Router; `apps/web` |
| Backend | FastAPI (Python), SQLAlchemy | `apps/api/main.py`; routers in `apps/api/routes/` |
| Database | PostgreSQL | Connection via `DATABASE_URL`; models in `apps/api/models/` |
| Auth | Clerk | Frontend: `@clerk/nextjs`. API: verify session JWT against Clerk JWKS (see `routes/auth.py` — demo mode until wired) |
| Payments | Stripe | Checkout Sessions; webhook endpoint marks payments paid and upgrades plan to Pro |
| AI Career Twin | API-side report (v1.0) | Readiness score + gaps + 90-day roadmap; LLM call is a v1.1 addition |
| Hosting | Azure | Target: Azure App Service (web + api) + Azure Database for PostgreSQL; static assets via Azure CDN |

## Data model

- **User** — email, clerk_id, name, plan (free/pro), is_admin
- **LearningPath** — slug, title, tagline, level, language, lessons_total
- **Enrollment** — user + path, lessons_completed, completed flag
- **Certificate** — unique code, user + path, issued_at
- **Payment** — user, Stripe session id, amount, status, plan

## Environments

| Env var | Where | Example |
|---------|-------|---------|
| `DATABASE_URL` | api | `postgresql://postgres:postgres@localhost:5432/launchpad` |
| `WEB_ORIGIN` | api | `http://localhost:3000` |
| `CLERK_SECRET_KEY` | api + web | `sk_test_...` (server only) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | web | `pk_test_...` |
| `STRIPE_SECRET_KEY` | api | `sk_test_...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | web | `pk_test_...` |
| `NEXT_PUBLIC_API_URL` | web | `http://localhost:8000` |
| `DEMO_AUTH` | api | `true` (dev only — never in production) |

## Azure hosting notes (v2.0)

- **Web**: Azure Static Web Apps or App Service (Node 20).
- **API**: Azure App Service (Python 3.12), `uvicorn main:app`.
- **DB**: Azure Database for PostgreSQL — Flexible Server.
- **Secrets**: Azure Key Vault; nothing in source control.
- **CI/CD**: GitHub Actions — build + test on PR, deploy on merge to main.
- **Cost watch**: start on Basic tiers; scale when Pro revenue covers it.
