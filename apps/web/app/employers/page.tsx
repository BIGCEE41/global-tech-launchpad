"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const TALENT = [
  {
    name: "Chauncey Rutledge",
    country: "United States",
    track: "AI Engineering",
    skills: ["Python", "Prompt Engineering", "RAG"],
    certificates: 0,
    projects: 2,
    score: 198,
    github: "https://github.com/BIGCEE41",
    linkedin: "https://www.linkedin.com/in/chauncey-rutledge-it/",
  },
];

export default function EmployersPage() {
  const [country, setCountry] = useState("");
  const [skill, setSkill] = useState("");
  const [minScore, setMinScore] = useState("");

  const results = TALENT.filter((t) => {
    if (country && !t.country.toLowerCase().includes(country.toLowerCase())) return false;
    if (skill && !t.skills.some((s) => s.toLowerCase().includes(skill.toLowerCase()))) return false;
    if (minScore && t.score < Number(minScore)) return false;
    return true;
  });

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Employer Hub
        </motion.h1>
        <p className="mt-3 text-white/60">
          Search discoverable talent by country, skill, certification,
          portfolio and experience.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Country"
            aria-label="Country"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="Skill (e.g. Python)"
            aria-label="Skill"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
            placeholder="Min Launchpad Score"
            aria-label="Minimum Launchpad Score"
            inputMode="numeric"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
        </div>

        <div className="mt-8 space-y-4">
          {results.length === 0 && (
            <p className="text-white/60">No talent matches that search yet.</p>
          )}
          {results.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <div className="text-xl font-bold">{t.name}</div>
                <div className="text-sm">
                  Launchpad Score{" "}
                  <span className="font-bold text-[#00E5FF]">{t.score}</span>
                </div>
              </div>
              <p className="mt-1 text-white/60">
                {t.track} · {t.country} · {t.projects} projects ·{" "}
                {t.certificates} certificates
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/80"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-4 text-sm">
                <a href={t.github} target="_blank" rel="noreferrer" className="text-[#00E5FF] underline">
                  GitHub
                </a>
                <a href={t.linkedin} target="_blank" rel="noreferrer" className="text-[#00E5FF] underline">
                  LinkedIn
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
