# API Specification — Global Tech Launchpad v1.0

Base URL: `http://localhost:8000` (dev) / the deployed API URL (prod).
Auth: `Authorization: Bearer <token>` (demo mode: `Bearer demo-<email>`).
All responses are JSON. Errors: `{ "detail": "..." }` with the HTTP status.

## Auth

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | — | `{first_name, last_name, email, password, country}` → user + token |
| POST | `/auth/login` | — | `{email, password}` → token + user (incl. plan from latest payment) |
| POST | `/auth/forgot-password` | — | `{email}` → reset instructions (demo: sets a reset code) |
| POST | `/auth/reset-password` | — | `{email, code, new_password}` → success |
| GET | `/auth/me` | Bearer | Current user profile |

## Learning paths & lessons

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/paths` | — | List the 6 learning paths (seeds on first call) |
| GET | `/paths/{id}` | — | One path with its lessons (video, reading, quiz, lab) |
| POST | `/paths/{id}/enroll` | Bearer | Enroll the current user |
| GET | `/paths/{id}/progress` | Bearer | Enrollment progress 0–100 |
| POST | `/paths/{id}/lessons/{lesson_id}/complete` | Bearer | Mark a lesson complete; updates progress; at 100% issues a certificate |

## Progress & dashboard

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/dashboard` | Bearer | Mission Control (mission, completion, level, XP, next milestone), Skills Graph, Launchpad Score, Student Success, career outcomes |
| GET | `/score` | Bearer | Launchpad Score breakdown by component + rank + next rank |

## AI Career Twin™

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/twin/generate` | Bearer | `{skills, education, certifications, goal, hours_per_week, country, learning_style}` → recommended path, roadmap, projects, certifications, timeline, salary expectation (market estimate, labeled) |
| GET | `/twin/reports` | Bearer | Saved Twin reports for the user |

## Resume Analyzer™

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/resume/analyze` | Bearer | `{resume_text, job_description}` → ATS score, formatting/content/keyword/impact scores, missing skills, suggestions (never invents numbers) |
| POST | `/resume/generate` | Bearer | `{role}` (Cloud / AI / Software Developer) → resume draft from the user's real projects + skills |
| POST | `/resume/linkedin` | Bearer | `{profile_text}` → headline/about/skills/gaps feedback + score |
| GET | `/resume/reviews` | Bearer | Past resume reviews |

## Interview Coach™

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/interview/start` | Bearer | `{track}` → first question from the track bank |
| POST | `/interview/answer` | Bearer | `{session_id, answer}` → Communication / Technical / Problem Solving / Confidence / Overall + strengths + improvements + next question |
| GET | `/interview/sessions` | Bearer | Past interview sessions + scores |

Voice interviews: future version — not in this spec.

## AI Mentor Team

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/mentor/chat` | Bearer | `{mentor, message}` — mentor is nova / orion / atlas / pulse / scout → reply + saved to history |
| GET | `/mentor/history?mentor=` | Bearer | Chat history for one mentor |

## Projects & Marketplace

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/projects` | — | Marketplace projects (title, status, GitHub, demo, skills, likes) |
| POST | `/projects` | Bearer | `{title, github_url, demo_url, skills}` → creates a project |
| POST | `/projects/{id}/like` | Bearer | Like a project (one like per user) |
| GET | `/projects/mine` | Bearer | The user's own projects |

## Certificates

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/certificates` | Bearer | The user's certificates |
| GET | `/certificates/verify/{code}` | — | Public verification: resolves LPAI-2026-000001 style codes to name/path/date, 404 if unknown |
| GET | `/certificates/{id}/pdf` | Bearer | Download the certificate PDF |

## Payments (Stripe, test mode)

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/payments/checkout` | Bearer | `{plan}` (pro / elite / lifetime) → Stripe Checkout URL, or a demo message when no key is configured |
| GET | `/payments` | Bearer | The user's payments (amount, plan, stripe_id) |

## Community

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/community/posts?channel=` | — | Posts in a channel (AI / Cloud / Software Dev / Career Advice / Job Opportunities) |
| POST | `/community/posts` | Bearer | `{channel, content}` → creates a post |
| POST | `/community/posts/{id}/like` | Bearer | Like a post |

## Jobs & Employer Portal

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/jobs` | — | Job board (starts empty; only real posted jobs) |
| POST | `/jobs` | Bearer | `{title, company, location, apply_link}` → posts a job |
| GET | `/jobs/match` | Bearer | Smart Job Matcher™: role matches from the user's skills/goal, with match %, missing skills, recommended action — matched against posted jobs and role profiles, never fake company listings |
| GET | `/employers/talent?country=&skill=&min_score=` | — | Searchable talent: public profiles with Launchpad Score, skills, certificates, projects |

## Portfolio

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/portfolio/{username}` | — | Public portfolio: projects, certificates, skills, GitHub, LinkedIn, Launchpad Score |
| GET | `/profile` | Bearer | The user's own profile (edit GitHub/LinkedIn/photo) |
| POST | `/profiles` | Bearer | `{photo_url, github_url, linkedin_url}` → save profile links |

## Vision Simulator™

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/vision/simulate` | — | `{current_job, target_role}` → 4 milestones (Today, 6, 12, 24 months), labeled as a projection |

## Admin (Founder Dashboard)

| Method | Path | Auth (admin) | Description |
|---|---|---|---|
| GET | `/admin/stats` | Admin | Total users, monthly revenue, enrollments, completions, countries, top plans, growth |
| GET | `/admin/north-star` | Admin | Students enrolled, certified, interviews earned, offers received, jobs landed, people hired |
| GET | `/admin/users` | Admin | User list |
| POST | `/admin/make-admin` | Admin | `{user_id}` → grants admin |
