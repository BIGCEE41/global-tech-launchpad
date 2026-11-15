"use client";

import { motion } from "framer-motion";
import CertificateCard from "@/components/CertificateCard";

// Certification Framework — four levels. IDs follow the pattern
// <prefix>-2026-<6-digit sequence>.
const LEVELS = [
  {
    level: "Level 1",
    name: "Launchpad Foundations Associate",
    certId: "LPFA-2026-000001",
    topics: ["Computer Basics", "Internet", "Cloud Basics", "AI Basics"],
  },
  {
    level: "Level 2",
    name: "Launchpad Cloud Associate",
    certId: "LPCA-2026-000001",
    topics: ["Networking", "Azure Fundamentals", "Linux", "Virtual Machines"],
  },
  {
    level: "Level 3",
    name: "Launchpad AI Associate",
    certId: "LPAI-2026-000001",
    topics: ["Python", "Prompt Engineering", "LLMs", "Embeddings", "RAG"],
  },
  {
    level: "Level 4",
    name: "Launchpad Professional Engineer",
    certId: "LPPE-2026-000001",
    topics: ["Capstone Project", "Portfolio Review", "Skills Assessment"],
  },
];

export default function CertificatesPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Certifications
        </motion.h1>
        <p className="mt-3 text-white/60">
          Branded credentials with a unique ID, QR verification and a public
          verification page. Finish a track to earn yours.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {LEVELS.map((l) => (
            <div key={l.name}>
              <CertificateCard
                level={l.level}
                name={l.name}
                certId={l.certId}
                earned={false}
              />
              <div className="mt-2 flex flex-wrap gap-2 px-1">
                {l.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-white/50">
          Already have a code?{" "}
          <a href="/certificates/verify" className="text-[#00E5FF] underline">
            Verify a certificate
          </a>
        </p>
      </div>
    </main>
  );
}
