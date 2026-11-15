# UI Sitemap — Global Tech Launchpad v1.0

Every screen, in one map. Wireframes for each page live in
`docs/wireframes.md`. Routes in `apps/web/app/`.

## Public (no login)

```
/
├── / (Homepage — hero, Ecosystem, Features, Career Paths,
│       Vision Simulator, Tech City, Stats, Pricing, CTA)
├── /about (mission, problem, promise, founder, real numbers)
├── /pricing (Free / Pro / Elite / Lifetime + add-ons)
├── /contact (contact form — saved to contact_messages)
├── /waitlist (join waitlist — saved to waitlist, goal picker)
├── /login
├── /register
└── /forgot-password
```

## Member area (login required)

```
├── /dashboard (Launchpad OS™ Mission Control, stats, Launchpad Score™,
│       Skills Graph, Student Success, modules, My Projects, certificates)
├── /career-twin (AI Career Twin™ — assessment + dashboard + roadmap)
├── /resume-analyzer (AI Resume Analyzer™ — ATS, generator, LinkedIn)
├── /interview-coach (AI Interview Coach™ — mock interviews, scoring)
├── /learning (Learning Hub — paths + AI Engineering Foundations)
├── /courses (Course Engine — modules, lessons, quiz, lab)
├── /projects (My Projects)
├── /marketplace (Project Marketplace — share + like)
├── /certificates (4-level framework)
│   └── /certificates/verify (public QR verification)
├── /profile (public portfolio — launchpad.tech/u/chauncey)
├── /support (Support Center — submit a ticket)
├── /community (channels + discussions)
├── /jobs (Job Board — post + apply)
├── /employers (Employer Hub — talent search)
├── /mentor (AI Mentor Team — Nova, Orion, Atlas, Pulse, Scout)
├── /vision (Future Vision Simulator™)
└── /tech-city (Tech City™)
```

## Founder area (admin only)

```
└── /admin (Founder Dashboard™)
    ├── User Analytics (users, countries, growth)
    ├── Revenue Tracking (MRR, plans, payments)
    ├── Course Management (paths, lessons, enrollments)
    ├── Support Center (NEW — not built yet)
    └── North Star: People Hired (enrolled, certified,
        interviews, offers, jobs landed)
```

## Legacy alias

- `/paths` → redirects to `/learning` (kept for old links only).
