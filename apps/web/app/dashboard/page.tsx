"use client";

import { motion } from "framer-motion";
import DashboardCards from "@/components/DashboardCards";
import LaunchpadScore from "@/components/LaunchpadScore";
import MissionControl from "@/components/MissionControl";
import SkillsGraph from "@/components/SkillsGraph";
import StudentSuccess from "@/components/StudentSuccess";

const modules = [
  { name: "Module 1", status: "done", label: "✅ Completed" },
  { name: "Module 2", status: "done", label: "✅ Completed" },
  { name: "Module 3", status: "in-progress", label: "🔄 In progress" },
  { name: "Module 4", status: "locked", label: "Locked" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Welcome, Chauncey
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          <span className="rounded-full bg-[#0078D4] px-4 py-1 text-sm font-semibold">
            Level: Builder
          </span>
          <span className="rounded-full border border-white/30 px-4 py-1 text-sm">
            Current Track: AI Engineering
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-10"
        >
          <DashboardCards />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-6"
        >
          <LaunchpadScore />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <MissionControl />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-6"
        >
          <SkillsGraph />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6"
        >
          <StudentSuccess />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10"
        >
          <h2 className="text-2xl font-bold">AI Engineering</h2>
          <div className="mt-4 space-y-3">
            {modules.map((m) => (
              <div
                key={m.name}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4"
              >
                <span className="font-semibold">{m.name}</span>
                <span
                  className={
                    m.status === "locked"
                      ? "text-sm text-white/40"
                      : "text-sm text-white/80"
                  }
                >
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10"
        >
          <h2 className="text-2xl font-bold">My Projects</h2>
          <div className="mt-4 space-y-3">
            {[
              { name: "AI Resume Reviewer", pct: 85 },
              { name: "ChatGPT Clone", pct: 15 },
            ].map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">{p.name}</span>
                  <span className="text-sm text-white/80">
                    {p.pct}% Complete
                  </span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#0078D4]"
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10"
        >
          <h2 className="text-2xl font-bold">Certificates</h2>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-white/60">No certificates earned yet</p>
            <p className="mt-1 text-sm text-white/40">
              Finish a learning path to 100% to earn your first certificate.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                disabled
                title="Available once you earn a certificate"
                className="cursor-not-allowed rounded-xl bg-[#0078D4] px-5 py-2.5 font-semibold text-white opacity-50"
              >
                Download PDF
              </button>
              <button
                disabled
                title="Available once you earn a certificate"
                className="cursor-not-allowed rounded-xl border border-white/30 px-5 py-2.5 font-semibold text-white opacity-50"
              >
                Share to LinkedIn
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10"
        >
          <h2 className="text-2xl font-bold">AI Career Twin</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm text-white/60">Education</div>
              <div className="mt-1 text-xl font-bold">CompTIA A+</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm text-white/60">Goal</div>
              <div className="mt-1 text-xl font-bold">Cloud Engineer</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm text-white/60">Hours Per Week</div>
              <div className="mt-1 text-xl font-bold">10</div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm text-white/60">Target Career</div>
            <div className="mt-1 text-2xl font-bold">Cloud Support Engineer</div>
            <div className="mt-4 text-sm text-white/60">Estimated Timeline</div>
            <div className="mt-1 text-lg font-semibold">4-6 Months</div>
            <div className="mt-4 text-sm text-white/60">Recommended Skills</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Azure", "Networking", "Linux", "Terraform"].map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-[#0078D4] px-3 py-1 text-sm font-semibold"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-4 text-sm text-white/60">Recommended Projects</div>
            <ul className="mt-2 list-inside list-disc space-y-1 text-white/90">
              <li>Cloud Monitoring Dashboard</li>
              <li>Azure Web App</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
