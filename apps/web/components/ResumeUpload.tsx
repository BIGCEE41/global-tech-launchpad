"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// ResumeUpload — paste a resume + a job description, get a real analysis.
// ATS score = keyword overlap + structure checks. No numbers are invented:
// suggestions point at what to add, never at a made-up metric.
const ACTION_VERBS = ["built", "created", "led", "improved", "reduced", "launched", "designed", "automated", "delivered", "resolved", "shipped", "optimized"];

function words(t: string): string[] {
  return t.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ").split(/\s+/).filter((w) => w.length > 3);
}

export default function ResumeUpload() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState<ReturnType<typeof analyze> | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);

  async function extractText(file: File): Promise<string> {
    const name = file.name.toLowerCase();
    if (name.endsWith(".txt")) {
      return await file.text();
    }
    if (name.endsWith(".docx")) {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({
        arrayBuffer: await file.arrayBuffer(),
      });
      return result.value;
    }
    if (name.endsWith(".pdf")) {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();
      const pdf = await pdfjs
        .getDocument({ data: await file.arrayBuffer() })
        .promise;
      let text = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text +=
          content.items
            .map((item) => ("str" in item ? item.str : ""))
            .join(" ") + "\n";
      }
      return text;
    }
    throw new Error("unsupported");
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileError(null);
    setParsing(true);
    try {
      const text = await extractText(file);
      if (!text.trim()) {
        setFileError(
          `We could not read any text from “${file.name}”. It may be a scanned image — try exporting it as text, or paste the resume instead.`
        );
        return;
      }
      setResume(text);
      setFileName(file.name);
      setResult(null);
    } catch {
      setFileError(
        `We could not parse “${file.name}”. Please upload a .pdf, .docx or .txt file, or paste the resume text instead.`
      );
    } finally {
      setParsing(false);
    }
  }

  function analyze() {
    const r = resume.toLowerCase();
    const jobWords = [...new Set(words(job))];
    const resumeWords = new Set(words(resume));
    const matched = jobWords.filter((w) => resumeWords.has(w));
    const missing = jobWords.filter((w) => !resumeWords.has(w)).slice(0, 8);
    const keywordScore = jobWords.length ? Math.round((matched.length / jobWords.length) * 100) : 0;
    const bullets = (resume.match(/^[•\-\*]/gm) ?? []).length;
    const hasNumbers = /\d/.test(resume);
    const actionCount = ACTION_VERBS.filter((v) => r.includes(v)).length;
    const formatting = Math.min(100, 40 + bullets * 10 + (resume.length > 500 ? 20 : 0));
    const content = Math.min(100, actionCount * 15 + (resume.length > 300 ? 25 : 0));
    const impact = hasNumbers ? 80 : 35;
    const ats = Math.round(keywordScore * 0.5 + formatting * 0.2 + content * 0.2 + impact * 0.1);
    const weakBullet = resume.split("\n").find((l) => l.trim().length > 10 && !/\d/.test(l));
    return { ats, keywordScore, formatting, content, impact, missing, weakBullet };
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!resume.trim() || !job.trim()) return;
    setResult(analyze());
  }

  return (
    <div>
      <form onSubmit={submit} className="space-y-4">
        <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 px-6 py-4">
          <label
            htmlFor="resume-file"
            className="block text-sm font-semibold text-white/80"
          >
            Or upload your resume — .pdf, .docx or .txt
          </label>
          <input
            id="resume-file"
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={handleFile}
            className="mt-2 w-full text-sm text-white/70 file:mr-3 file:rounded-full file:border-0 file:bg-[#0078D4] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#0063ad]"
          />
          {parsing && (
            <p className="mt-2 text-sm text-white/60">Reading your file…</p>
          )}
          {fileName && !fileError && (
            <p className="mt-2 text-sm text-white/70">
              Loaded “{fileName}” — {resume.length.toLocaleString()} characters.
              You can edit the text below before analyzing.
            </p>
          )}
          {fileError && (
            <p className="mt-2 text-sm text-red-300">{fileError}</p>
          )}
        </div>
        <textarea
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          placeholder="Paste your resume text here"
          aria-label="Resume text"
          rows={8}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
        />
        <textarea
          value={job}
          onChange={(e) => setJob(e.target.value)}
          placeholder="Paste the job description here"
          aria-label="Job description"
          rows={6}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
        />
        <button type="submit" className="rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad]">
          Analyze resume
        </button>
      </form>

      {result && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
          <div>
            <div className="text-sm text-white/60">ATS Compatibility</div>
            <div className="mt-1 text-4xl font-bold text-[#00E5FF]">{result.ats}/100</div>
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              ["Formatting", result.formatting],
              ["Content", result.content],
              ["Keywords", result.keywordScore],
              ["Impact", result.impact],
            ].map(([label, score]) => (
              <div key={label as string} className="rounded-xl border border-white/10 p-3">
                <div className="text-2xl font-bold">{score}</div>
                <div className="mt-1 text-xs text-white/60">{label} Score</div>
              </div>
            ))}
          </div>
          <div>
            <div className="text-sm font-semibold text-white/80">Missing Skills</div>
            {result.missing.length === 0 ? (
              <p className="mt-1 text-white/70">No key job words missing — good coverage.</p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {result.missing.map((m) => (
                  <span key={m} className="rounded-full bg-[#7B61FF] px-3 py-1 text-sm font-semibold">{m}</span>
                ))}
              </div>
            )}
          </div>
          {result.weakBullet && (
            <div>
              <div className="text-sm font-semibold text-white/80">AI Suggestion</div>
              <p className="mt-1 text-white/70">Current: “{result.weakBullet.trim()}”</p>
              <p className="mt-1 text-white/90">
                Suggested: add a measurable result to this bullet — how many,
                how fast, or what changed. Don’t invent a number; use one from
                your real work.
              </p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
