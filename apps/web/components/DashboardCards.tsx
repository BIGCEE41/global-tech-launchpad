"use client";

import { motion } from "framer-motion";

const CARDS = [
  { label: "Current Career Path", value: "AI Engineer", bar: null },
  { label: "Learning Progress", value: "20%", bar: 20 },
  { label: "Certificates", value: "0", bar: null },
  { label: "Projects", value: "2", bar: null },
  { label: "Job Readiness Score", value: "15%", bar: 15 },
];

export default function DashboardCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {CARDS.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white"
        >
          <div className="text-sm text-white/60">{c.label}</div>
          <div className="mt-1 text-3xl font-bold">{c.value}</div>
          {c.bar !== null && (
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#0078D4]"
                style={{ width: `${c.bar}%` }}
              />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
