"use client";

import { motion } from "framer-motion";

// Tech City™ — a futuristic virtual city. Each building is a career.
// Building height comes from real progress: the city expands as you level up.
// Current level: Builder.
const BUILDINGS = [
  { name: "AI Tower", emoji: "🏢", pct: 24, note: "AI Engineering — 24%" },
  { name: "Cloud Center", emoji: "🏢", pct: 0, note: "Cloud Engineering — 0%" },
  { name: "Developer Hub", emoji: "🏢", pct: 40, note: "Projects — 2 of 5" },
  { name: "Cybersecurity Fortress", emoji: "🏢", pct: 0, note: "Cybersecurity — 0%" },
];

export default function TechCity() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
      <h3 className="text-lg font-bold">Tech City™</h3>
      <p className="mt-1 text-sm text-white/60">
        Your city grows as you level up. Current level: Builder.
      </p>
      <div className="mt-6 flex items-end justify-around gap-3">
        {BUILDINGS.map((b, i) => (
          <motion.div
            key={b.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-1 flex-col items-center"
          >
            <div
              className="flex w-full max-w-[90px] items-start justify-center rounded-t-lg bg-gradient-to-b from-[#0078D4] to-[#7B61FF] pt-2 text-2xl"
              style={{ height: `${60 + b.pct * 1.6}px` }}
            >
              {b.emoji}
            </div>
            <div className="mt-2 text-center text-xs font-semibold">{b.name}</div>
            <div className="text-center text-[11px] text-white/50">{b.note}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
