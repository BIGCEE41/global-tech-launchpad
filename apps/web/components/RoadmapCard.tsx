"use client";

import { motion } from "framer-motion";

export default function RoadmapCard({
  title,
  timeline,
  months,
  skills,
  projects,
}: {
  title: string;
  timeline: string;
  months: { month: number; focus: string }[];
  skills: string[];
  projects: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white"
    >
      <div className="text-sm text-white/60">Target Career</div>
      <div className="mt-1 text-2xl font-bold">{title}</div>
      <div className="mt-4 text-sm text-white/60">Estimated Timeline</div>
      <div className="mt-1 text-lg font-semibold">{timeline}</div>

      <div className="mt-4 text-sm text-white/60">Month by month</div>
      <ol className="mt-2 space-y-1">
        {months.map((m) => (
          <li key={m.month} className="text-white/90">
            <span className="font-semibold">Month {m.month}:</span> {m.focus}
          </li>
        ))}
      </ol>

      <div className="mt-4 text-sm text-white/60">Recommended Skills</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {skills.map((s) => (
          <span key={s} className="rounded-full bg-[#0078D4] px-3 py-1 text-sm font-semibold">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 text-sm text-white/60">Recommended Projects</div>
      <ul className="mt-2 list-inside list-disc space-y-1 text-white/90">
        {projects.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </motion.div>
  );
}
