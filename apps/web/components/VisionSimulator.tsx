"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Future Vision Simulator™ — see your career journey, step by step.
// Milestones are projections, not promises: they show the path, not a guarantee.
const PATHS: Record<string, { label: string; steps: { at: string; role: string }[] }> = {
  "Cloud Engineer": {
    label: "Cloud",
    steps: [
      { at: "Today", role: "Help Desk Technician" },
      { at: "6 Months", role: "Cloud Support Engineer" },
      { at: "12 Months", role: "Cloud Engineer" },
      { at: "24 Months", role: "Cloud Architect" },
    ],
  },
  "AI Engineer": {
    label: "AI",
    steps: [
      { at: "Today", role: "Help Desk Technician" },
      { at: "6 Months", role: "AI Associate" },
      { at: "12 Months", role: "AI Engineer" },
      { at: "24 Months", role: "Senior AI Engineer" },
    ],
  },
  "Software Developer": {
    label: "Software",
    steps: [
      { at: "Today", role: "Help Desk Technician" },
      { at: "6 Months", role: "Junior Developer" },
      { at: "12 Months", role: "Software Developer" },
      { at: "24 Months", role: "Senior Developer" },
    ],
  },
};

export default function VisionSimulator() {
  const [job, setJob] = useState("Help Desk Technician");
  const [target, setTarget] = useState("Cloud Engineer");
  const path = PATHS[target];
  const steps = [{ at: "Today", role: job }, ...path.steps.slice(1)];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
      <h3 className="text-lg font-bold">Future Vision Simulator™</h3>
      <p className="mt-1 text-sm text-white/60">
        Enter your current job and see your journey.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input
          value={job}
          onChange={(e) => setJob(e.target.value)}
          placeholder="Current Job"
          aria-label="Current Job"
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
        />
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          aria-label="Target career"
          className="rounded-2xl border border-white/10 bg-[#0A0F1E] px-5 py-3 text-white outline-none focus:border-[#0078D4]"
        >
          {Object.keys(PATHS).map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="mt-6 space-y-4">
        {steps.map((s, i) => (
          <motion.div
            key={`${s.at}-${s.role}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0078D4] text-sm font-bold">
              {i + 1}
            </div>
            <div>
              <div className="text-sm text-white/60">{s.at}</div>
              <div className="font-semibold">{s.role}</div>
            </div>
            {i < steps.length - 1 && <div className="ml-2 text-white/40">↓</div>}
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-xs text-white/40">
        A projection of the path — milestones depend on your pace, projects
        and interviews, not a guarantee.
      </p>
    </div>
  );
}
