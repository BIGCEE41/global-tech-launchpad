"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Msg = { role: "you" | "mentor"; text: string };

type Mentor = {
  id: string;
  name: string;
  focus: string;
  intro: string;
  reply: (q: string) => string;
};

function careerReply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("resume"))
    return "For your resume: lead with projects, not courses. One line per project — what you built, what it does, and the tech. Keep it to one page and put your GitHub link at the top.";
  if (s.includes("interview"))
    return "Interview prep in three steps: 1) Know your projects cold — what you built and why. 2) Practice explaining one concept out loud. 3) Prepare two questions to ask them. Ask the Interview Coach for a mock question.";
  if (s.includes("roadmap") || s.includes("plan"))
    return "Your roadmap at 10 hours a week: Python first, then Prompt Engineering, LLM Fundamentals, Embeddings, RAG, and a portfolio project in month 6. The Career Twin on your dashboard has your full plan.";
  return "I help with career planning, resume reviews and roadmaps. Tell me your goal and your hours per week and I'll sketch your path.";
}

function codingReply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("error") || s.includes("bug") || s.includes("fix"))
    return "Paste the error message and the code around it. I'll explain what it means, why it happens, and the fix — then show you how to avoid it next time.";
  if (s.includes("react"))
    return "React in one line: components are functions that return UI, and state is what changes. Build a small component first — a button that counts clicks — then grow from there.";
  if (s.includes("fastapi") || s.includes("api"))
    return "FastAPI in one line: a function with a decorator becomes an endpoint. Start with GET / returning a message, then add a POST that takes JSON. The Launchpad API itself is built this way.";
  return "I help with Python, React, FastAPI and debugging. Paste code or an error and we'll work through it together.";
}

function cloudReply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("azure"))
    return "Azure in one line: a resource group holds everything for one project. Start with a free App Service, deploy a tiny app, then add a database. Your Twin roadmap starts with Azure Fundamentals.";
  if (s.includes("docker"))
    return "Docker in one line: a Dockerfile is a recipe that builds the same environment everywhere. Start with python:3.12-slim, copy your app in, and run it. Then try docker compose for app + database.";
  if (s.includes("kubernetes") || s.includes("k8s"))
    return "Kubernetes in one line: it runs your containers and restarts them when they fail. Learn Docker first, then a Deployment and a Service — that's 80% of what you need at the start.";
  return "I help with Azure, AWS, Docker and Kubernetes. Tell me what you're deploying and I'll walk you through it.";
}

function interviewReply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("mock") || s.includes("question") || s.includes("ask"))
    return "Mock question: 'Explain RAG to a non-technical hiring manager in under a minute.' Try answering it out loud, then tell me your answer and I'll score it — clarity, completeness, and confidence.";
  if (s.includes("score") || s.includes("feedback"))
    return "I score answers on three things: clarity (could a non-expert follow it?), completeness (did you cover the what, the why and the result?), and confidence (short pauses beat long rambles). Try one and I'll score it.";
  return "I'm your Interview Coach. I run realistic interviews, score your answers, and tell you exactly what to improve. Say 'mock question' and we'll start.";
}

function scoutReply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("ats"))
    return "ATS in one line: the system reads keywords, not design. Match the job description's exact words, use standard section titles (Experience, Skills, Education), and skip tables and graphics.";
  if (s.includes("bullet") || s.includes("experience"))
    return "A strong bullet is: action verb + what you did + a real result. 'Built a Streamlit app' is weak; 'Built a Streamlit sales agent that verifies 9/9 statistics' is strong. Never invent a number — use one from your real work.";
  return "I'm Scout, your Resume Analyzer. Paste your resume and a job description on the Resume Analyzer page and I'll score it — or ask me about ATS, bullets, or LinkedIn.";
}

const MENTORS: Mentor[] = [
  { id: "nova", name: "Nova — Career Coach", focus: "Career planning, resumes, roadmaps", intro: "Hi, I'm Nova, your Career Coach. Let's plan your path into tech.", reply: careerReply },
  { id: "orion", name: "Orion — AI Mentor", focus: "Python, LLMs, RAG, agents", intro: "Hi, I'm Orion, your AI Mentor. Paste code or an error and we'll work through it.", reply: codingReply },
  { id: "atlas", name: "Atlas — Cloud Mentor", focus: "Azure, AWS, Docker, Kubernetes", intro: "Hi, I'm Atlas, your Cloud Mentor. Tell me what you're deploying.", reply: cloudReply },
  { id: "pulse", name: "Pulse — Interview Coach", focus: "Realistic interviews, scoring, feedback", intro: "Hi, I'm Pulse, your Interview Coach. Say 'mock question' and we'll start.", reply: interviewReply },
  { id: "scout", name: "Scout — Resume Analyzer", focus: "ATS scores, resume fixes, LinkedIn", intro: "Hi, I'm Scout, your Resume Analyzer. Ask me about ATS, bullets, or LinkedIn.", reply: scoutReply },
];

export default function MentorPage() {
  const [mentorId, setMentorId] = useState("nova");
  const mentor = MENTORS.find((m) => m.id === mentorId) ?? MENTORS[0];
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([{ role: "mentor", text: mentor.intro }]);

  function pick(m: Mentor) {
    setMentorId(m.id);
    setMessages([{ role: "mentor", text: m.intro }]);
  }

  function send(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "you", text: q }, { role: "mentor", text: mentor.reply(q) }]);
    setInput("");
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          AI Mentor Team
        </motion.h1>
        <p className="mt-3 text-white/60">
          Four experts, one team. Pick the mentor for the job.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {MENTORS.map((m) => (
            <button
              key={m.id}
              onClick={() => pick(m)}
              className={`rounded-2xl border p-4 text-left ${
                m.id === mentorId
                  ? "border-[#0078D4] bg-[#0078D4]/15"
                  : "border-white/10 bg-white/5 hover:border-white/30"
              }`}
            >
              <div className="font-bold">{m.name}</div>
              <div className="mt-1 text-sm text-white/60">{m.focus}</div>
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-4 ${
                m.role === "mentor"
                  ? "border-[#7B61FF]/40 bg-[#7B61FF]/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="text-xs font-semibold uppercase tracking-wide text-white/50">
                {m.role === "mentor" ? mentor.name : "You"}
              </div>
              <p className="mt-1 text-white/90">{m.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={send} className="mt-6 flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask your ${mentor.name}…`}
            aria-label="Ask your mentor"
            className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button
            type="submit"
            className="rounded-2xl bg-[#0078D4] px-6 py-4 font-semibold text-white hover:bg-[#0063ad]"
          >
            Send
          </button>
        </form>
        <p className="mt-4 text-xs text-white/40">
          Guided mentors — connect to OpenAI when an API key is set; until
          then they answer from built-in coaching.
        </p>
      </div>
    </main>
  );
}
