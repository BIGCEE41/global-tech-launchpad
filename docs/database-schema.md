# Database Schema — Global Tech Launchpad v1.0

PostgreSQL. Every table below is either already in `apps/api/models/models.py`
or defined here for the next build. Field lists the founder gave are kept
verbatim; new fields are marked NEW.

## users

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| first_name | String(100) | |
| last_name | String(100) | |
| email | String(255), unique, indexed | login identity |
| password_hash | String(255) | salted hash, never plaintext |
| country | String(100), nullable | |
| role | String(50), default "learner" | learner / admin |
| created_at | DateTime | |

## profiles (NEW — added 2026-11-14)

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id, unique | one profile per user |
| photo_url | String(512), nullable | |
| github_url | String(512), nullable | |
| linkedin_url | String(512), nullable | |

## learning_paths

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| title | String(255) | |
| description | Text, nullable | |
| category | String(100) | AI / Cloud / Software Dev / Cybersecurity |
| level | String(50) | beginner / intermediate / advanced |
| price | Integer | cents; 0 = free |

## lessons

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| course_id | Integer FK → learning_paths.id | |
| title | String(255) | |
| content | Text, nullable | reading |
| video_url | String(512), nullable | empty = "Video coming soon" |
| quiz | Text, nullable | NEW — quiz questions, one per line |
| lab | Text, nullable | NEW — hands-on lab instructions |

## enrollments

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| course_id | Integer FK → learning_paths.id | |
| progress | Integer, 0–100 | percent complete |

## projects

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| title | String(255) | |
| status | String(64), default "in_progress" | in_progress / complete |
| github_url | String(512), nullable | |
| demo_url | String(512), nullable | NEW |
| skills | String(512), nullable | NEW — comma-separated skills used |

## certificates

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| course_id | Integer FK → learning_paths.id | |
| certificate_url | String(512), nullable | PDF download |
| issued_at | DateTime | |
| code | String(64), unique, NEW | e.g. LPAI-2026-000001 |
| level | String(100), NEW | Foundations / Cloud / AI / Professional |

Certificate framework:
- Level 1 — Launchpad Foundations Associate (LPFA-…)
- Level 2 — Launchpad Cloud Associate (LPCA-…)
- Level 3 — Launchpad AI Associate (LPAI-…) + Launchpad Software Associate
- Level 4 — Launchpad Professional Engineer (LPPE-…)

## payments

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| amount | Integer | cents |
| plan | String(50) | free / pro / elite / lifetime |
| stripe_id | String(255), nullable | Stripe session/payment id |

## subscriptions (NEW)

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| plan | String(50) | pro / elite / lifetime |
| status | String(50) | active / cancelled / past_due |
| started_at | DateTime | |
| ends_at | DateTime, nullable | null = lifetime |

## twin_reports

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| skills | Text | input snapshot |
| goal | String(255) | target role |
| hours_per_week | Integer | |
| country | String(100), nullable | |
| learning_style | String(100), nullable | NEW |
| recommended_path | String(255) | output |
| timeline | String(100) | e.g. "4-6 Months" |
| salary_expectation | String(255), nullable | market estimate, labeled as such |
| created_at | DateTime | |

## resume_reviews

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| resume_text | Text | pasted resume |
| job_description | Text, nullable | |
| ats_score | Integer, 0–100 | |
| formatting_score | Integer | |
| content_score | Integer | |
| keyword_score | Integer | |
| impact_score | Integer | |
| missing_skills | Text, nullable | comma-separated |
| created_at | DateTime | |

## linkedin_reviews

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| profile_text | Text | pasted LinkedIn text |
| score | Integer, 0–100 | |
| feedback | Text | structured headline/about/skills/gaps |
| created_at | DateTime | |

## mentor_messages

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| mentor | String(50) | nova / orion / atlas / pulse / scout |
| role | String(20) | user / mentor |
| message | Text | |
| created_at | DateTime | |

## interview_sessions (NEW)

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| track | String(100) | AI Engineering / Cloud Engineering / Software Development |
| question | Text | |
| answer | Text | |
| communication | Integer, 0–25 | |
| technical | Integer, 0–25 | |
| problem_solving | Integer, 0–25 | |
| confidence | Integer, 0–25 | |
| overall | Integer, 0–100 | |
| created_at | DateTime | |

## skill_assessments (NEW)

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| skill | String(100) | e.g. Python |
| score | Integer, 0–100 | |
| taken_at | DateTime | |

## community_posts

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| channel | String(100) | AI Engineering / Cloud / Software Dev / Career Advice / Job Opportunities |
| content | Text | |
| likes | Integer, default 0 | NEW |
| created_at | DateTime | |

## project_likes (NEW)

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| project_id | Integer FK → projects.id | |
| user_id | Integer FK → users.id | |
| created_at | DateTime | unique (project_id, user_id) |

## jobs

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| title | String(255) | |
| company | String(255) | |
| location | String(255), nullable | |
| apply_link | String(512), nullable | |
| posted_by | Integer FK → users.id, nullable | employer who posted it |
| created_at | DateTime | |

## job_matches (NEW)

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id | |
| job_id | Integer FK → jobs.id, nullable | null = role-level match |
| role | String(255) | e.g. Cloud Support Engineer |
| match_pct | Integer, 0–100 | |
| missing_skills | Text, nullable | |
| created_at | DateTime | |

## vision_simulations (NEW)

| Column | Type | Notes |
|---|---|---|
| id | Integer PK | |
| user_id | Integer FK → users.id, nullable | null = anonymous |
| current_job | String(255) | |
| target_role | String(255) | |
| milestones | Text | JSON: [{at, role}] |
| created_at | DateTime | |

## Relationships (summary)

- users 1—1 profiles; 1—N enrollments, projects, certificates, payments,
  subscriptions, twin_reports, resume_reviews, linkedin_reviews,
  mentor_messages, interview_sessions, skill_assessments, community_posts,
  jobs (as poster), job_matches, vision_simulations.
- learning_paths 1—N lessons, enrollments, certificates.
- projects 1—N project_likes.
- jobs 1—N job_matches.

## Launchpad Score™ — formula note

MVP 1.0 formula (live since 2026-11-14, applied at the founder's
"do what's best for the company"): Projects 30%, Courses 25%,
Certificates 15%, Interview Readiness 15%, Resume Quality 10%,
Community Activity 5%.
"Courses" = overall learning progress % (the dashboard Learning
Progress card), NOT the count of fully completed courses.
Score = weighted sum × 10 (0–1000). Levels: Explorer, Builder,
Developer, Engineer, Architect, Elite.

**Status 2026-11-14:** the MVP 1.0 formula is now live: score 260,
Rank Builder, next rank Developer. It supersedes the v1.0 formula
(also 260 — the Courses value 24 equals the old Skills value 24, so
the total is unchanged), the master formula (187) and the Sprint 4
formula (195).
