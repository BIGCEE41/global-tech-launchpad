"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "6", label: "Learning paths" },
  { value: "24", label: "Lessons" },
  { value: "3", label: "Career tracks" },
  { value: "100%", label: "Free to start" },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rounded-2xl border border-white/10 bg-white/5 px-2 py-6 text-white"
          >
            <div className="text-3xl font-bold text-[#00E5FF]">{s.value}</div>
            <div className="mt-1 text-sm text-white/60">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
