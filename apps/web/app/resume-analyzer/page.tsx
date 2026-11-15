"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ResumeUpload from "@/components/ResumeUpload";

// Resume Generator — builds a resume from the learner's REAL info.
// LinkedIn Optimizer — deterministic checks on headline + about.
const TEMPLATES: Record<string, string> = {
  "AI Engineer Resume": `Chauncey Rutledge — AI Engineer
CompTIA A+ Certified | Per Scholas AI Prompt Engineering Certificate (Nov 2026)

Projects
- Deallens — Sales Intelligence Agent (Streamlit, Groq, Python): structured briefings with a deterministic compliance audit; 9/9 statistics verified.
- WhatsApp Sales Chatbot — Groq-powered sales assistant for a Python course.
- PDF Handbook Chat — RAG app with session workspace isolation (Streamlit, LightRAG, Grok).

Skills: Python, Prompt Engineering, RAG, Streamlit, FastAPI, SQL`,
  "Cloud Engineer Resume": `Chauncey Rutledge — Cloud Engineer
CompTIA A+ Certified | Per Scholas AI Prompt Engineering Certificate (Nov 2026)

Projects
- Cloud Monitoring Dashboard — Azure monitoring project (in progress).
- Azure Web App — deployed web app on Azure (in progress).
- Deallens — Sales Intelligence Agent (Streamlit, Groq, Python).

Skills: Azure, Networking, Linux, Terraform, Python, SQL`,
  "Software Developer Resume": `Chauncey Rutledge — Software Developer
CompTIA A+ Certified | Per Scholas AI Prompt Engineering Certificate (Nov 2026)

Projects
- Deallens — Sales Intelligence Agent (Streamlit, Groq, Python).
- NEAN-ARENA — Python/FastAPI real-time game server, 12 tests passing.
- ChatGPT Clone — conversational app (in progress).

Skills: Python, FastAPI, SQL, React, Git, APIs`,
};

export default function ResumeAnalyzerPage() {
  const [role, setRole] = useState("AI Engineer Resume");
  const [headline, setHeadline] = useState("");
  const [about, setAbout] = useState("");
  const [tips, setTips] = useState<string[] | null>(null);

  function checkLinkedIn() {
    const t: string[] = [];
    if (headline.length === 0) t.push("Add a headline — it is the first thing recruiters read.");
    else if (headline.length > 220) t.push("Shorten the headline — keep it under 220 characters.");
    else t.push("Headline length looks good.");
    if (!/python|ai|cloud|engineer/i.test(headline)) t.push("Put your target role or core skill in the headline (e.g. Python, AI, Cloud).");
    if (about.trim().split(/\s+/).length < 40) t.push("Expand the About section to 40+ words — what you build and what you want next.");
    if (!/github|project/i.test(about)) t.push("Mention a project or your GitHub in About — proof beats adjectives.");
    setTips(t);
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl">
          AI Resume Analyzer™
        </motion.h1>
        <p className="mt-3 text-white/60">
          Upload your resume (.pdf, .docx or .txt) or paste it below, plus a
          job description — get an ATS score, the skills gap, and fixes you
          can actually use.
        </p>

        <div className="mt-10">
          <ResumeUpload />
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-bold">Resume Generator</h2>
          <p className="mt-1 text-sm text-white/60">Start from your real projects and skills.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.keys(TEMPLATES).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  r === role ? "bg-[#0078D4] text-white" : "border border-white/20 text-white/80 hover:border-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl bg-black/40 p-4 text-sm text-white/90">
            {TEMPLATES[role]}
          </pre>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-bold">LinkedIn Optimizer</h2>
          <p className="mt-1 text-sm text-white/60">Paste your headline and About — get recommendations.</p>
          <input
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="LinkedIn headline"
            aria-label="LinkedIn headline"
            className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="LinkedIn About section"
            aria-label="LinkedIn About section"
            rows={5}
            className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button onClick={checkLinkedIn} className="mt-4 rounded-2xl bg-[#0078D4] px-8 py-3 font-semibold text-white hover:bg-[#0063ad]">
            Check my LinkedIn
          </button>
          {tips && (
            <ul className="mt-4 list-inside list-disc space-y-1 text-white/90">
              {tips.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
