"use client";

import { motion } from "framer-motion";

// Student Success Dashboard — real numbers, not examples.
// Launchpad Score uses the MVP 1.0 formula:
// Projects 30%, Courses 25%, Certificates 15%, Interview Readiness 15%,
// Resume Quality 10%, Community Activity 5%.
// "Courses" = overall learning progress % (the dashboard Learning
// Progress card), NOT the count of fully completed courses.
const SCORE_PARTS = [
  { label: "Projects", pct: 40, weight: 0.3 },
  { label: "Courses", pct: 20, weight: 0.25 },
  { label: "Certificates", pct: 0, weight: 0.15 },
  { label: "Interview Readiness", pct: 15, weight: 0.15 },
  { label: "Resume Quality", pct: 57, weight: 0.1 },
  { label: "Community Activity", pct: 0, weight: 0.05 },
];

export function computeWeightedScore(): number {
  const total = SCORE_PARTS.reduce((sum, p) => sum + p.pct * p.weight, 0);
  return Math.round(total * 10);
}

const OUTCOMES = [
  { label: "Interviews Obtained", value: "0" },
  { label: "Resumes Submitted", value: "0" },
  { label: "Certifications Earned", value: "0" },
  { label: "Portfolio Projects", value: "2" },
  { label: "Offers Received", value: "0" },
];

export default function StudentSuccess() {
  const score = computeWeightedScore();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white"
    >
      <h3 className="text-lg font-bold">Student Success</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <div className="text-sm text-white/60">Launchpad Score</div>
          <div className="mt-1 text-3xl font-bold text-[#00E5FF]">{score}</div>
        </div>
        <div>
          <div className="text-sm text-white/60">Projects Completed</div>
          <div className="mt-1 text-3xl font-bold">2</div>
        </div>
        <div>
          <div className="text-sm text-white/60">Courses Completed</div>
          <div className="mt-1 text-3xl font-bold">0</div>
        </div>
        <div>
          <div className="text-sm text-white/60">Certificates</div>
          <div className="mt-1 text-3xl font-bold">0</div>
        </div>
        <div>
          <div className="text-sm text-white/60">Job Readiness</div>
          <div className="mt-1 text-3xl font-bold">15%</div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-[#0078D4]/40 bg-[#0078D4]/10 p-4">
        <span className="text-sm text-white/60">Recommended Next Step: </span>
        <span className="font-semibold">Build AI Resume Reviewer</span>
        <span className="text-sm text-white/60"> — finish it to lift your score and your portfolio.</span>
      </div>

      <div className="mt-5">
        <div className="text-sm font-semibold text-white/80">Real Career Outcomes</div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {OUTCOMES.map((o) => (
            <div key={o.label} className="rounded-xl border border-white/10 p-3">
              <div className="text-2xl font-bold">{o.value}</div>
              <div className="mt-1 text-xs text-white/60">{o.label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
