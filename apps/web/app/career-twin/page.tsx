"use client";

import { motion } from "framer-motion";
import CareerTwinForm from "@/components/CareerTwinForm";
import RoadmapCard from "@/components/RoadmapCard";
import { CLOUD_ENGINEERING_ROADMAP } from "@/lib/ai";

// AI Career Twin™ dashboard — the founder's real numbers:
// Target Cloud Support Engineer, 4-6 months, 24% readiness,
// next goal Azure Fundamentals, today's mission: Tokenization (Module 3).
export default function CareerTwinPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          AI Career Twin™
        </motion.h1>
        <p className="mt-3 text-white/60">
          Your personal AI career strategist. Assess, set a goal, get a
          roadmap and a weekly action plan.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 rounded-2xl border border-[#0078D4]/40 bg-[#0078D4]/10 p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-sm text-white/60">Target Role</div>
              <div className="mt-1 text-xl font-bold">Cloud Support Engineer</div>
            </div>
            <div>
              <div className="text-sm text-white/60">Timeline</div>
              <div className="mt-1 text-xl font-bold">4-6 Months</div>
            </div>
            <div>
              <div className="text-sm text-white/60">Current Readiness</div>
              <div className="mt-1 text-xl font-bold">24%</div>
            </div>
            <div>
              <div className="text-sm text-white/60">Next Goal</div>
              <div className="mt-1 text-xl font-bold">Azure Fundamentals</div>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4">
            <span className="text-sm text-white/60">Today's Mission: </span>
            <span className="font-semibold">Complete Tokenization — Module 3</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8"
        >
          <CareerTwinForm />
        </motion.div>

        <div className="mt-10">
          <RoadmapCard
            title="Cloud Support Engineer"
            timeline="4-6 Months"
            months={CLOUD_ENGINEERING_ROADMAP}
            skills={["Azure", "Networking", "Linux", "Terraform"]}
            projects={["Cloud Monitoring Dashboard", "Azure Web App"]}
          />
        </div>
      </div>
    </main>
  );
}
