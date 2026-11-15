"use client";

import { motion } from "framer-motion";

// Launchpad OS™ — Mission Control. Gamified dashboard.
// XP formula (transparent, from real numbers):
// XP = Learning Progress × 10 + Projects × 100 + Certificates × 200
// Chauncey now: 24 × 10 + 2 × 100 + 0 × 200 = 440 XP.
const XP = 20 * 10 + 2 * 100 + 0 * 200;

export default function MissionControl() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-[#00E5FF]/40 bg-[#00E5FF]/5 p-6 text-white"
    >
      <div className="text-sm text-white/60">Mission Control</div>
      <h3 className="mt-1 text-2xl font-bold">Welcome, Chauncey</h3>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <div className="text-xs text-white/50">Current Mission</div>
          <div className="mt-1 font-semibold">Become AI Engineer</div>
        </div>
        <div>
          <div className="text-xs text-white/50">Completion</div>
          <div className="mt-1 text-2xl font-bold">20%</div>
        </div>
        <div>
          <div className="text-xs text-white/50">Level</div>
          <div className="mt-1 font-semibold">Builder</div>
        </div>
        <div>
          <div className="text-xs text-white/50">XP</div>
          <div className="mt-1 text-2xl font-bold text-[#00E5FF]">{XP.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-xs text-white/50">Next Milestone</div>
          <div className="mt-1 font-semibold">AI Associate Certification</div>
        </div>
      </div>

      <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0078D4] to-[#00E5FF]"
          style={{ width: "20%" }}
        />
      </div>
      <p className="mt-3 text-xs text-white/40">
        XP = progress × 10 + projects × 100 + certificates × 200. Finish
        lessons, ship projects and earn certificates to level up.
      </p>
    </motion.div>
  );
}
