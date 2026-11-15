"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// InterviewSimulator — mock interviews with guided scoring.
// Scores are computed from the answer itself (key concepts covered,
// structure, directness), not from a hidden model — the feedback says
// exactly what was measured.
type Question = { q: string; concepts: string[] };

const QUESTIONS: Record<string, Question[]> = {
  "AI Engineering": [
    { q: "Explain RAG to a non-technical hiring manager in under a minute.", concepts: ["retriev", "embed", "context", "ground", "document", "search"] },
    { q: "What is prompt engineering, and why does it matter?", concepts: ["instruction", "example", "context", "iterat", "clear"] },
    { q: "What is a transformer, in simple terms?", concepts: ["attention", "sequence", "token", "parallel", "context"] },
  ],
  "Cloud Engineering": [
    { q: "What is the difference between IaaS, PaaS and SaaS?", concepts: ["infrastructure", "platform", "software", "control", "manag"] },
    { q: "How would you troubleshoot a virtual machine that won't start?", concepts: ["log", "network", "disk", "resource", "status"] },
    { q: "What is Docker, and why do teams use it?", concepts: ["container", "image", "environment", "consistent", "deploy"] },
  ],
  "Software Development": [
    { q: "Explain REST API design in one minute.", concepts: ["endpoint", "http", "stateless", "json", "verb"] },
    { q: "How would you design a database for a todo app?", concepts: ["table", "key", "relationship", "index", "schema"] },
    { q: "What is the difference between SQL and NoSQL?", concepts: ["relational", "schema", "scale", "document", "structured"] },
  ],
};

const TRACKS = Object.keys(QUESTIONS);

export default function InterviewSimulator() {
  const [track, setTrack] = useState(TRACKS[0]);
  const [qi, setQi] = useState(0);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState<{ communication: number; technical: number; problemSolving: number; confidence: number; overall: number; strengths: string[]; improvements: string[] } | null>(null);

  const question = QUESTIONS[track][qi];

  function pickTrack(t: string) {
    setTrack(t);
    setQi(0);
    setAnswer("");
    setScore(null);
  }

  function nextQuestion() {
    setQi((i) => (i + 1) % QUESTIONS[track].length);
    setAnswer("");
    setScore(null);
  }

  function submitAnswer(e: React.FormEvent) {
    e.preventDefault();
    const a = answer.toLowerCase();
    const words = answer.trim().split(/\s+/).length;
    const covered = question.concepts.filter((c) => a.includes(c));
    const technical = Math.round((covered.length / question.concepts.length) * 25);
    const communication = Math.min(25, Math.round(words / 4) + (answer.includes(".") ? 5 : 0));
    const problemSolving = /step|first|then|because|so |approach|plan/i.test(answer) ? 20 : 10;
    const confidence = /don't know|not sure|maybe|i guess/i.test(a) ? 12 : 22;
    const overall = communication + technical + problemSolving + confidence;
    const strengths: string[] = [];
    const improvements: string[] = [];
    if (technical >= 15) strengths.push("Technical concepts covered");
    else improvements.push(`Cover more key ideas: ${question.concepts.filter((c) => !a.includes(c)).join(", ")}`);
    if (words >= 40) strengths.push("Clear, full answer");
    else improvements.push("Give a longer answer — aim for 40+ words with an example");
    if (confidence >= 20) strengths.push("Confident, direct tone");
    else improvements.push("Drop the hedging — state what you know");
    setScore({ communication, technical, problemSolving, confidence, overall, strengths, improvements });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {TRACKS.map((t) => (
          <button
            key={t}
            onClick={() => pickTrack(t)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              t === track ? "bg-[#0078D4] text-white" : "border border-white/20 text-white/80 hover:border-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
        <div className="text-sm text-white/60">Question {qi + 1} of {QUESTIONS[track].length} · {track}</div>
        <p className="mt-2 text-xl font-semibold">{question.q}</p>
        <form onSubmit={submitAnswer} className="mt-4 space-y-4">
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer…"
            aria-label="Your answer"
            rows={5}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <div className="flex gap-3">
            <button type="submit" className="rounded-2xl bg-[#0078D4] px-8 py-3 font-semibold text-white hover:bg-[#0063ad]">
              Score my answer
            </button>
            <button type="button" onClick={nextQuestion} className="rounded-2xl border border-white/30 px-8 py-3 font-semibold text-white hover:border-white">
              Next question
            </button>
          </div>
        </form>
      </div>

      {score && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
          <div className="text-sm text-white/60">Interview Score</div>
          <div className="mt-1 text-4xl font-bold text-[#00E5FF]">{score.overall}/100</div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Communication", score.communication],
              ["Technical Accuracy", score.technical],
              ["Problem Solving", score.problemSolving],
              ["Confidence", score.confidence],
            ].map(([label, s]) => (
              <div key={label as string} className="rounded-xl border border-white/10 p-3">
                <div className="text-2xl font-bold">{s}<span className="text-sm text-white/50">/25</span></div>
                <div className="mt-1 text-xs text-white/60">{label}</div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <div className="text-sm font-semibold text-white/80">Strengths</div>
            <ul className="mt-1 list-inside list-disc text-white/90">
              {score.strengths.map((s) => <li key={s}>✅ {s}</li>)}
            </ul>
          </div>
          <div className="mt-3">
            <div className="text-sm font-semibold text-white/80">Needs Improvement</div>
            <ul className="mt-1 list-inside list-disc text-white/90">
              {score.improvements.map((s) => <li key={s}>⚠ {s}</li>)}
            </ul>
          </div>
          <p className="mt-4 text-xs text-white/40">
            Guided scoring: technical accuracy counts the key concepts in your
            answer, the rest counts structure and tone.
          </p>
        </motion.div>
      )}
    </div>
  );
}
