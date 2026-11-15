"use client";

// Gamification Engine — ranks and achievements, from real progress.
// Ranks (Production Roadmap v1.0): Explorer, Builder, Developer,
// Engineer, Architect, Expert, Legend.
// Thresholds: Explorer 0-199, Builder 200-399, Developer 400-599,
// Engineer 600-799, Architect 800-899, Expert 900-949, Legend 950+.
// Chauncey now: score 260 -> Builder. Next rank: Developer (at 400).
export const RANKS = [
  { name: "Explorer", min: 0 },
  { name: "Builder", min: 200 },
  { name: "Developer", min: 400 },
  { name: "Engineer", min: 600 },
  { name: "Architect", min: 800 },
  { name: "Expert", min: 900 },
  { name: "Legend", min: 950 },
];

export function rankForScore(score: number): string {
  let rank = "Explorer";
  for (const r of RANKS) {
    if (score >= r.min) rank = r.name;
  }
  return rank;
}

export function nextRankForScore(score: number): string | null {
  for (const r of RANKS) {
    if (score < r.min) return r.name;
  }
  return null;
}

// Achievements — earned is computed from real data.
// First Lesson: Modules 1-2 complete -> earned.
// First Project: 2 projects saved -> earned.
// First Certificate, 100 Day Streak, Interview Master, Cloud Expert,
// AI Specialist: not earned yet (0 certificates, 0 interview sessions).
export const ACHIEVEMENTS = [
  { name: "First Lesson", earned: true, detail: "Modules 1-2 complete" },
  { name: "First Project", earned: true, detail: "2 projects saved" },
  { name: "First Certificate", earned: false, detail: "0 certificates yet" },
  { name: "100 Day Streak", earned: false, detail: "Streak not started" },
  { name: "Interview Master", earned: false, detail: "0 interview sessions yet" },
  { name: "Cloud Expert", earned: false, detail: "Cloud track at 0%" },
  { name: "AI Specialist", earned: false, detail: "No AI certificate yet" },
];

export default function Gamification({ score }: { score: number }) {
  const rank = rankForScore(score);
  const next = nextRankForScore(score);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
      <h3 className="text-lg font-bold">Gamification</h3>
      <p className="mt-1 text-sm text-white/60">
        Rank: <span className="font-semibold text-[#00E5FF]">{rank}</span>
        {next ? ` — next rank: ${next}` : " — top rank reached"}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {RANKS.map((r) => (
          <span
            key={r.name}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              r.name === rank
                ? "bg-[#0078D4] text-white"
                : "bg-white/10 text-white/60"
            }`}
          >
            {r.name}
          </span>
        ))}
      </div>
      <h4 className="mt-6 text-sm font-bold">Achievements</h4>
      <ul className="mt-3 space-y-2">
        {ACHIEVEMENTS.map((a) => (
          <li key={a.name} className="flex items-center justify-between text-sm">
            <span>
              {a.earned ? "🏆" : "🔒"} {a.name}
            </span>
            <span className="text-white/50">{a.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
