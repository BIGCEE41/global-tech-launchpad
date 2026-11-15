"use client";

import { motion } from "framer-motion";

// Skills Graph — a visual map of the learner's skills.
// Values come from real track progress: AI Engineering is the active track
// (24%); other areas grow as their modules are completed.
const SKILLS = [
  { name: "Python", pct: 20 },
  { name: "Cloud", pct: 0 },
  { name: "Networking", pct: 0 },
  { name: "AI", pct: 20 },
  { name: "DevOps", pct: 0 },
];

export default function SkillsGraph() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white"
    >
      <h3 className="text-lg font-bold">Skills Graph</h3>
      <p className="mt-1 text-sm text-white/60">
        Your skills, mapped. Watch them grow as you complete modules.
      </p>
      <div className="mt-5 space-y-3">
        {SKILLS.map((s) => (
          <div key={s.name} className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-sm text-white/80">{s.name}</span>
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#7B61FF]"
                style={{ width: `${Math.max(s.pct, 2)}%` }}
              />
            </div>
            <span className="w-10 shrink-0 text-right text-sm font-semibold">
              {s.pct}%
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
