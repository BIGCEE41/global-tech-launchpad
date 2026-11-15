"use client";

import { motion } from "framer-motion";

// Launchpad Score (TM) — like a credit score, but for tech careers.
// MVP 1.0 formula: Projects 30%, Courses 25%, Certificates 15%,
// Interview Readiness 15%, Resume Quality 10%, Community Activity 5%.
// "Courses" = overall learning progress % (the dashboard Learning
// Progress card), NOT the count of fully completed courses — that
// would read 0 for every new learner and punish them for starting.
// Chauncey now: 40x0.30 + 24x0.25 + 0x0.15 + 15x0.15 + 57x0.10 + 0x0.05
// = 25.95 -> 260. Rank: Builder. Next rank: Developer.
// Levels: Explorer, Builder, Developer, Engineer, Architect, Elite.
// (Resume Quality 57 = his real Resume Reviewer score; Community 0 = no posts yet.)
const PARTS = [
  { label: "Projects", pct: 40, weight: 0.3 }, // 2 of 5 portfolio projects
  { label: "Courses", pct: 20, weight: 0.25 }, // learning progress, dashboard card
  { label: "Certificates", pct: 0, weight: 0.15 },
  { label: "Interview Readiness", pct: 15, weight: 0.15 },
  { label: "Resume Quality", pct: 57, weight: 0.1 },
  { label: "Community Activity", pct: 0, weight: 0.05 },
];

export function computeLaunchpadScore(): number {
  const total = PARTS.reduce((sum, p) => sum + p.pct * p.weight, 0);
  return Math.round(total * 10);
}

export default function LaunchpadScore() {
  const score = computeLaunchpadScore();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-[#7B61FF]/40 bg-[#7B61FF]/10 p-6 text-white"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-lg font-bold">Launchpad Score™</h3>
        <span className="text-4xl font-bold text-[#00E5FF]">{score}</span>
      </div>
      <p className="mt-1 text-sm text-white/60">
        Your career-readiness score. Rank: Builder — next rank: Developer.
        Employers can view it — raise it by learning, building and earning
        certificates.
      </p>
      <div className="mt-5 space-y-3">
        {PARTS.map((p) => (
          <div key={p.label}>
            <div className="flex justify-between text-sm">
              <span className="text-white/80">{p.label}</span>
              <span className="font-semibold">{p.pct}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#0078D4]"
                style={{ width: `${p.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
