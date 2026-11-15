"use client";

import { motion } from "framer-motion";
import CourseCard from "@/components/CourseCard";
import ProgressBar from "@/components/ProgressBar";

// Course Engine: Course → Module → Lesson → Quiz → Lab.
// MVP 1.0 AI Engineering Path — 10 modules. Completed modules stay
// completed: Generative AI and Prompt Engineering (now modules 2 and 3).
// Tokenization folds into LLM Fundamentals (module 4).
const MODULES = [
  {
    name: "Python Foundations",
    lesson: "Your first Python program",
    done: false,
    reading:
      "Python is the language the whole AI track runs on. In this lesson you install Python, open a terminal, and write your first program: print('Hello, world!'). You will learn variables (storing a value in a name), strings (text in quotes), and input() (asking the user for something). Lab: build a small calculator that adds two numbers the user types in.",
  },
  { name: "Generative AI", lesson: "What is Generative AI?", done: true, reading: "Generative AI creates new text, images and code from a prompt. You learn what a model is, what it was trained on, and where its answers come from — so you can use it well and spot when it is guessing." },
  { name: "Prompt Engineering", lesson: "Writing your first prompt", done: true, reading: "A good prompt gives the model a role, a task, and an example of what good output looks like. You practice rewriting a vague prompt into a clear one and compare the results side by side." },
  {
    name: "LLM Fundamentals",
    lesson: "How large language models work",
    done: false,
    reading:
      "A large language model predicts the next word, one word at a time, based on everything it has seen so far. This lesson covers tokens — the pieces of text a model actually reads (a word can be one token or several) — and why a model's context window is a hard limit on how much it can consider at once. You will count tokens in a few sample sentences and see how the same text can be split differently. Lab: measure how many tokens your own prompts use.",
  },
  { name: "Transformers", lesson: "Attention, simply explained", done: false, reading: "Transformers are the architecture behind modern LLMs. The key idea is attention: when the model reads a word, it looks back at the other words in the sentence and decides which ones matter most for understanding it." },
  { name: "Embeddings", lesson: "Words as numbers", done: false, reading: "An embedding turns a word or a sentence into a list of numbers that captures its meaning. Words with similar meanings end up close together, which is what makes search by meaning possible." },
  { name: "Vector Databases", lesson: "Searching by meaning", done: false, reading: "A vector database stores embeddings and finds the closest matches to a question — not by matching keywords, but by matching meaning. This is the memory layer that retrieval systems are built on." },
  { name: "RAG", lesson: "Retrieval-Augmented Generation", done: false, reading: "RAG grounds a model in your own documents: retrieve the relevant passages first, then let the model answer using them. You learn the full pipeline — chunk, embed, store, retrieve, generate — and why it cuts down on made-up answers." },
  { name: "Agents", lesson: "Agents that take action", done: false, reading: "An agent is a model that can plan steps and use tools — search the web, run code, call an API — instead of only answering in text. You learn the loop: think, act, observe, repeat." },
  {
    name: "Capstone",
    lesson: "Build your AI Resume Analyzer",
    done: false,
    reading:
      "Your capstone pulls the whole track together: build an AI Resume Analyzer that reads a resume, compares it with a job description, and returns an ATS score with missing skills and fixes. You will use Python, prompt engineering, embeddings, and RAG — and ship it as a real project on your portfolio with a GitHub link and a demo.",
  },
];

export default function CoursesPage() {
  const done = MODULES.filter((m) => m.done).length;
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Courses
        </motion.h1>
        <p className="mt-3 text-white/60">
          Every lesson has a video, reading, quiz, lab and project.
        </p>

        <div className="mt-10">
          <CourseCard
            title="AI Engineering Foundations"
            modules={MODULES.length}
            completedModules={done}
            href="/learning"
          />
        </div>

        <div className="mt-8 space-y-3">
          {MODULES.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold">
                    Module {i + 1}: {m.name}
                  </div>
                  <div className="mt-1 text-sm text-white/60">
                    Lesson {i + 1}: {m.lesson} · Quiz {i + 1} · Lab {i + 1}
                  </div>
                </div>
                <span className="shrink-0 text-sm text-white/80">
                  {m.done ? "✅ Complete" : "Not started"}
                </span>
              </div>
              <div className="mt-3">
                <ProgressBar pct={m.done ? 100 : 0} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {m.reading}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
