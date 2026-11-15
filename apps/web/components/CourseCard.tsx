"use client";

import { motion } from "framer-motion";
import ProgressBar from "./ProgressBar";

export default function CourseCard({
  title,
  modules,
  completedModules,
  href,
}: {
  title: string;
  modules: number;
  completedModules: number;
  href: string;
}) {
  const pct = modules > 0 ? Math.round((completedModules / modules) * 100) : 0;
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="block rounded-2xl border border-white/10 bg-white/5 p-6 text-white hover:border-[#0078D4]"
    >
      <div className="text-xl font-bold">{title}</div>
      <p className="mt-1 text-sm text-white/60">
        {modules} modules · {completedModules} complete
      </p>
      <div className="mt-4">
        <ProgressBar pct={pct} />
      </div>
      <div className="mt-1 text-sm text-white/60">{pct}% complete</div>
    </motion.a>
  );
}
