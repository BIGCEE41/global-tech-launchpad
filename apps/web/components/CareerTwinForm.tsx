"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// CareerTwinForm — the full assessment: Skills → Goal → Analysis → Roadmap.
// Salary expectations are market estimates (2026 sources), not promises:
// AI Engineer entry $100K–$135K base (Glassdoor/Built In); Cloud Support
// Engineer 0–2 yrs $70K–$92K (Skillsoft IT Skills & Salary Report).
const SALARY: Record<string, string> = {
  "AI Engineer": "$100K–$135K base (entry level, US 2026 — Glassdoor/Built In)",
  "Cloud Support Engineer": "$70K–$92K base (0–2 yrs, US 2026 — Skillsoft)",
  "Cloud Engineer": "$82K–$96K base (foundational certs, US 2026 — Skillsoft)",
};

const PATHS: Record<string, { path: string; projects: string[]; certs: string[]; timeline: string }> = {
  "AI Engineer": {
    path: "AI Engineer",
    projects: ["AI Resume Reviewer", "PDF Chatbot", "AI Career Coach"],
    certs: ["Launchpad AI Associate", "Launchpad Professional Engineer"],
    timeline: "9 Months",
  },
  "Cloud Support Engineer": {
    path: "Cloud Support Engineer",
    projects: ["Cloud Monitoring Dashboard", "Azure Web App"],
    certs: ["Launchpad Cloud Associate", "Launchpad Professional Engineer"],
    timeline: "4-6 Months",
  },
  "Cloud Engineer": {
    path: "Cloud Engineer",
    projects: ["Cloud Monitoring Dashboard", "Azure Web App"],
    certs: ["Launchpad Cloud Associate", "Launchpad Professional Engineer"],
    timeline: "6 Months",
  },
  "Software Developer": {
    path: "Software Developer",
    projects: ["ChatGPT Clone", "Portfolio Website"],
    certs: ["Launchpad Foundations Associate", "Launchpad Professional Engineer"],
    timeline: "6-9 Months",
  },
};

export default function CareerTwinForm() {
  const [skills, setSkills] = useState("CompTIA A+");
  const [education, setEducation] = useState("Per Scholas AI Prompt Engineering");
  const [certs, setCerts] = useState("CompTIA A+, Per Scholas AI Prompt Engineering");
  const [goal, setGoal] = useState("Cloud Support Engineer");
  const [hours, setHours] = useState("10");
  const [country, setCountry] = useState("United States");
  const [style, setStyle] = useState("Hands-on projects");
  const [result, setResult] = useState<ReturnType<typeof analyze> | null>(null);

  function analyze() {
    const p = PATHS[goal] ?? PATHS["Cloud Support Engineer"];
    const known = skills.toLowerCase();
    const gaps = ["Azure", "Networking", "Linux", "Terraform"].filter(
      (s) => !known.includes(s.toLowerCase())
    );
    return { ...p, gaps, salary: SALARY[goal] ?? "Salary data not loaded for this role yet." };
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setResult(analyze());
  }

  const inputCls =
    "w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]";

  return (
    <div>
      <form onSubmit={submit} className="space-y-4">
        <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Current Skills" aria-label="Current Skills" className={inputCls} />
        <input value={education} onChange={(e) => setEducation(e.target.value)} placeholder="Education" aria-label="Education" className={inputCls} />
        <input value={certs} onChange={(e) => setCerts(e.target.value)} placeholder="Certifications" aria-label="Certifications" className={inputCls} />
        <select value={goal} onChange={(e) => setGoal(e.target.value)} aria-label="Career Goal" className={`${inputCls} bg-[#0A0F1E]`}>
          <option>Cloud Support Engineer</option>
          <option>AI Engineer</option>
          <option>Cloud Engineer</option>
          <option>Software Developer</option>
        </select>
        <input value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Available Hours Per Week" aria-label="Available Hours Per Week" inputMode="numeric" className={inputCls} />
        <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" aria-label="Country" className={inputCls} />
        <select value={style} onChange={(e) => setStyle(e.target.value)} aria-label="Preferred Learning Style" className={`${inputCls} bg-[#0A0F1E]`}>
          <option>Hands-on projects</option>
          <option>Video lessons</option>
          <option>Reading + quizzes</option>
          <option>Live mentorship</option>
        </select>
        <button type="submit" className="rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad]">
          Generate Roadmap
        </button>
      </form>

      {result && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
          <div className="text-sm text-white/60">Recommended Career Path</div>
          <div className="mt-1 text-2xl font-bold">{result.path}</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <div className="text-sm text-white/60">Job Timeline</div>
              <div className="mt-1 font-semibold">{result.timeline}</div>
            </div>
            <div>
              <div className="text-sm text-white/60">Salary Expectation</div>
              <div className="mt-1 font-semibold">{result.salary}</div>
            </div>
          </div>
          <div className="mt-4 text-sm text-white/60">Skill Gap</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {result.gaps.length === 0 ? (
              <span className="text-white/80">No major gaps — you're ready to build.</span>
            ) : (
              result.gaps.map((g) => (
                <span key={g} className="rounded-full bg-[#7B61FF] px-3 py-1 text-sm font-semibold">{g}</span>
              ))
            )}
          </div>
          <div className="mt-4 text-sm text-white/60">Recommended Projects</div>
          <ul className="mt-2 list-inside list-disc space-y-1 text-white/90">
            {result.projects.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="mt-4 text-sm text-white/60">Certifications</div>
          <ul className="mt-2 list-inside list-disc space-y-1 text-white/90">
            {result.certs.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p className="mt-4 text-xs text-white/40">
            Weekly roadmap updates, skill-gap analysis, personalized project
            suggestions and progress tracking come with the Twin.
          </p>
        </motion.div>
      )}
    </div>
  );
}
