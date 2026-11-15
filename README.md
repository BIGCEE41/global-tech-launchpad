# Global Tech Launchpad

**Learn. Build. Launch.**

Learn tech from zero, anywhere in the world — and launch your career.
Guided learning paths, an AI Career Twin, certificates, and Pro upgrades
via Stripe.

**Version:** 1.0

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion |
| Backend | FastAPI (Python), SQLAlchemy |
| Database | PostgreSQL |
| Auth | Clerk (demo mode for local dev) |
| Payments | Stripe (test mode) |
| Hosting | Azure (target — see `docs/architecture.md`) |

## Features (v1.0)

- ✅ Landing page
- ✅ Login / Register
- ✅ User dashboard
- ✅ AI Career Twin
- ✅ Learning paths (6 paths)
- ✅ Stripe payments (Pro $17/month)
- ✅ Certificate system (auto-issue at 100%, verify by code)
- ✅ Responsive design
- ✅ Admin dashboard

## Folder map

```
global-tech-launchpad/
├── apps/
│   ├── web/                  # Next.js 15 frontend
│   │   ├── app/              # page.tsx, layout.tsx, globals.css
│   │   ├── components/       # Navbar, Hero, Features, CareerPaths, Pricing, Footer
│   │   └── public/           # logo.svg
│   └── api/                  # FastAPI backend
│       ├── main.py           # app setup, CORS, routers
│       ├── routes/           # auth, paths, progress, certificates, payments, admin
│       ├── models/           # User, LearningPath, Enrollment, Certificate, Payment
│       └── database/         # Postgres connection + session
├── branding/                 # logo concepts, color guide, typography
├── docs/                     # roadmap, business plan, architecture
└── README.md
```

## Authentication (Clerk)

- Email sign up / login, forgot password, and Google, GitHub, Microsoft login.
- Set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` in
  `apps/web/.env.local` (see `apps/web/.env.example`) to turn Clerk on.
  Without keys the app runs in demo mode with the local API auth.
- Social logins are switched on in the Clerk dashboard: User &
  Authentication → Social connections → enable Google, GitHub, Microsoft.
- `apps/web/middleware.ts` protects `/dashboard`, `/career-twin` and
  `/profile` when Clerk is configured.

## Run locally

### Fresh setup (from scratch)

```bash
npx create-next-app@latest global-tech-launchpad \
  --typescript \
  --tailwind \
  --app

cd global-tech-launchpad

npm install framer-motion lucide-react
```

### Prerequisites

- Node.js 20+, Python 3.12+, PostgreSQL running locally.

### 1. Database

```bash
createdb launchpad
```

### 2. API

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # fill in DATABASE_URL etc.
uvicorn main:app --reload --port 8000
```

API docs: http://localhost:8000/docs — Health check: http://localhost:8000/health

### 3. Web

```bash
cd apps/web
npm install
cp .env.example .env.local      # set NEXT_PUBLIC_API_URL etc.
npm run dev
```

App: http://localhost:3000

## Environment variables

| Variable | Where | Notes |
|----------|-------|-------|
| `DATABASE_URL` | api | Postgres connection string |
| `WEB_ORIGIN` | api | CORS origin, default `http://localhost:3000` |
| `CLERK_SECRET_KEY` | api | Server-side only; demo mode until set |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | web | Clerk publishable key |
| `STRIPE_SECRET_KEY` | api | Test key `sk_test_...`; checkout is demo mode without it |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | web | Stripe publishable key |
| `NEXT_PUBLIC_API_URL` | web | Default `http://localhost:8000` |
| `DEMO_AUTH` | api | `true` for local dev only — never in production |

## Demo mode

Without Clerk/Stripe keys the app runs end to end in demo/test mode:

- Auth: send `Authorization: Bearer demo-<email>` to the API; the user
  is auto-created.
- Checkout: returns a clear "demo mode" message instead of a Stripe URL.

## Docs

- `docs/roadmap.md` — what v1.0 has, what's next
- `docs/business-plan.md` — audience, pricing, revenue
- `docs/architecture.md` — how the pieces fit + Azure notes
- `branding/` — logo, colors, typography
