# Business Plan — Global Tech Launchpad (short version)

## Core promise

Go from beginner to job-ready AI Engineer, Cloud Engineer, or Software
Developer with guided learning, real projects, certifications, and
AI-powered career coaching. Everything on the platform supports that
promise. The moat is career transformation, not courses: Assessment →
AI Career Twin → Learning Plan → Projects → Portfolio → Certification →
Interview Prep → Employment.

## The problem

Career switchers — especially in Brazil and the US — want into tech but
don't know where to start, can't tell good courses from bad, and have no
proof of skill employers trust.

## The product

One platform: guided learning paths from absolute zero, an AI Career Twin
that coaches each learner, and verifiable certificates on completion.

## Audience

1. **Career switchers** (primary): adults 20–40, no CS degree, learning
   after work. Portuguese-first in Brazil, English in North America.
2. **Students**: supplementing school with job-ready skills.
3. **Employers / schools** (v2.0): hiring partners and classroom plans.

## Pricing

| Plan | Price | Includes |
|------|-------|----------|
| Free | $0 | First lessons of every path, dashboard, community |
| Pro  | $29/month | All paths + AI Career Twin + certificates |
| Elite | $99/month | Everything in Pro + premium mentorship + employer portal access |
| Lifetime | $499 one-time | Everything in Pro, forever |
| Premium Coaching | $199–$499 | Resume review, LinkedIn optimization, interview prep, personalized career plan |
| Employer Portal | $99–$999/month | View talent and Launchpad Scores; $99 small / $299 growing / $999 enterprise |

## Business structure — Global Tech Launchpad LLC

- Form a New York LLC for liability protection, business banking, a
  Stripe business account, hiring contractors, and easier investment later.
- Steps: file Articles of Organization with NY Dept. of State ($200),
  publish the formation notice (NY publication requirement), get an EIN
  from the IRS (free, online), open a business bank account, keep business
  money separate from personal money. The founder already holds a separate
  sole-proprietor EIN for his Sabiá business — the LLC gets its own EIN.
- This is not legal advice; confirm the current NY filing fee and
  publication rules on the Dept. of State site before filing.

## Revenue engine

1. **Pro Membership ($29/month)**: learning paths, AI Career Twin,
   certificates, community.
2. **Premium Coaching ($199–$499)**: resume review, LinkedIn
   optimization, interview preparation, personalized career plan.
3. **Employer Recruiting Portal ($99–$999/month)**: companies pay to view
   talent and Launchpad Scores, priced by company size.

## Launchpad Score™

Like a credit score, but for tech careers. Skills + Projects +
Certifications + Interview Readiness, on a 0–1000 scale. Employers can
view it; students are motivated to raise it. Computed from the learner's
real dashboard numbers (see `components/LaunchpadScore.tsx`).

## First-year goal

- **Month 1–3**: build MVP, get the first 25 users.
- **Month 4–6**: first paying customers, collect testimonials.
- **Month 7–12**: launch AI Mentor, build certificates, reach 500+ users.
- **Year 1 target**: 2,000+ users, $2,000–$5,000 MRR.

## MVP revenue goals

- **Month 1**: 100 users, 10 paid, $290 MRR.
- **Month 3**: 500 users, 50 paid, $1,450 MRR.
- **Month 12**: 5,000 users, 250 paid, $7,250+ MRR.

## Future revenue streams

- Pro Membership $29/month, Elite $99/month, Lifetime $499.
- Corporate Training $2,000+.
- Recruiting Platform $299+/month.
- Certification Exams $49–$199.

## Certification framework

| Level | Certificate | Tracks |
|-------|-------------|--------|
| 1 | Launchpad Foundations Associate | Computer Basics, Internet, Cloud Basics, AI Basics |
| 2 | Launchpad Cloud Associate | Networking, Azure Fundamentals, Linux, Virtual Machines |
| 3 | Launchpad AI Associate | Python, Prompt Engineering, LLMs, Embeddings, RAG |
| 4 | Launchpad Professional Engineer | Capstone Project, Portfolio Review, Skills Assessment |

IDs follow `<prefix>-2026-<sequence>` (LPFA / LPCA / LPAI / LPPE).

## Lesson structure

Every lesson: Video + Reading + Quiz + Lab + Project. The Lesson model
carries `video_url`, `content` (reading), `quiz` and `lab` fields.

## The Launchpad Ecosystem™

Six pillars, one outcome: hired. Discover (AI Career Twin™) → Learn
(Launchpad Academy™) → Build (ProjectForge™) → Prove (Certificates™)
→ Showcase (Portfolio Builder™) → Get Hired (Launchpad Hiring
Network™). Homepage promise: "Go from beginner to hired AI Engineer,
Cloud Engineer, or Software Developer with AI-powered career guidance,
hands-on projects, certifications, and employer connections."

## North Star metric

People Hired — not course views. Tracked on the Founder Dashboard:
Students Enrolled, Students Certified, Interviews Earned, Job Offers
Received, Engineering Jobs Landed.

## 12-month vision

- **Quarter 1**: MVP, AI Career Twin™, Resume Analyzer™, Interview Coach™.
- **Quarter 2**: Learning Platform, Certificates, Portfolio Builder™.
- **Quarter 3**: Hiring Network, Employer Portal, Launchpad Score™.
- **Quarter 4**: Mobile App, Global Expansion, Multi-Language Support.

## Revenue math (illustrative)

- 1,000 Pro subscribers × $17 = **$17,000/month**.
- 5,000 Pro subscribers × $17 = **$85,000/month**.
- Costs at that scale: Azure hosting + Postgres (~$100–300/mo),
  Stripe fees (~2.9% + $0.30 per payment), content production.

## Go-to-market

1. Free lesson content on Instagram/TikTok (the Sabiá funnel) drives
   sign-ups.
2. Free → Pro upgrade inside the product (certificate + Career Twin are
   Pro-only).
3. Affiliates and creators (40% commission model, as proven with the
   Hotmart program).
4. Employers: hire from certified graduates (v2.0).

## Risks

- Content quality is the moat — paths must be genuinely good, not just
  long.
- Payment conversion depends on the free experience being strong.
- Never promise jobs or riches; sell skills, practice and proof.

## One-Page Vision Statement

Global Tech Launchpad exists to help anyone, anywhere, launch a successful
career in technology. Our platform combines AI-powered career guidance,
personalized learning roadmaps, hands-on projects, portfolio development,
resume optimization, interview preparation, certifications, and employer
connections into a single career transformation system. Unlike traditional
learning platforms that stop at education, Global Tech Launchpad focuses on
outcomes. Every feature is designed to move users from beginner to job-ready
professional in AI, Cloud Engineering, Software Development, and related
technology fields.

Our mission is simple: Learn. Build. Launch.

From the first assessment to the first job offer, Global Tech Launchpad
provides the guidance, tools, and opportunities needed to help learners
achieve meaningful career success.

## Founder Command Center (Phase A, Production Roadmap v1.0)

Admin modules: Users, Revenue, Subscriptions, Courses, Certificates,
Support Tickets, Analytics, Marketing. Dashboard tracks Total Users,
Monthly Revenue, Active Members, Certificates Issued, Career Reports
Generated, Resume Analyses Completed, Interview Sessions Completed.
Analytics Engine tracks signups, login frequency, course completion,
revenue, conversion rate, countries and career goals — real numbers only
(the 42% / 31% / 27% goal split in the roadmap is an example, not data).

Gamification ranks: Explorer, Builder, Developer, Engineer, Architect,
Expert, Legend. Achievements: First Lesson, First Project, First
Certificate, 100 Day Streak, Interview Master, Cloud Expert, AI Specialist.

Revenue targets: Year 1 — 1,000 users, 100 paid, $3,000 MRR. Year 2 —
10,000 users, 1,000 paid, $30,000+ MRR. Year 3 — 50,000+ users, employer
partnerships, certification program, recruiting network.

Launchpad Marketplace™ is a future revenue stream (users sell templates,
prompts, projects, courses, mentorship sessions; platform keeps a fee) —
not Day 1. Mobile apps (iOS/Android) are post-launch.
