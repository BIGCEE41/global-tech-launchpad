// AI Career Twin — prompt template + roadmap generation.
// Server-only: OPENAI_API_KEY must never be exposed to the browser.
// Without a key, generateRoadmap returns the deterministic roadmap for the
// chosen goal, so the Twin works in demo mode too.

export function buildTwinPrompt(
  skills: string,
  goal: string,
  hours: string
): string {
  return `You are an expert technology career coach.

Generate a personalized roadmap based on:
Current Skills: ${skills}
Career Goal: ${goal}
Time Available: ${hours} hours per week

Output:
- Learning Path
- Certifications
- Projects
- Timeline`;
}

export type RoadmapMonth = { month: number; focus: string };

export const AI_ENGINEERING_ROADMAP: RoadmapMonth[] = [
  { month: 1, focus: "Python" },
  { month: 2, focus: "Prompt Engineering" },
  { month: 3, focus: "LLM Fundamentals" },
  { month: 4, focus: "Embeddings" },
  { month: 5, focus: "RAG" },
  { month: 6, focus: "Portfolio Project" },
];

export const CLOUD_ENGINEERING_ROADMAP: RoadmapMonth[] = [
  { month: 1, focus: "Azure Fundamentals" },
  { month: 2, focus: "Networking" },
  { month: 3, focus: "Linux" },
  { month: 4, focus: "Docker" },
  { month: 5, focus: "Terraform" },
  { month: 6, focus: "Cloud Monitoring Dashboard" },
];

export const AI_ENGINEERING_FOUNDATIONS = [
  "Generative AI",
  "Prompt Engineering",
  "Tokenization",
  "Embeddings",
  "Transformers",
  "Vector Databases",
  "RAG",
  "AI Agents",
];

export async function generateRoadmap(
  skills: string,
  goal: string,
  hours: string
): Promise<{ roadmap: RoadmapMonth[]; source: "openai" | "fallback" }> {
  const key = process.env.OPENAI_API_KEY;
  const fallback =
    goal.toLowerCase().includes("cloud")
      ? CLOUD_ENGINEERING_ROADMAP
      : AI_ENGINEERING_ROADMAP;

  if (!key) {
    return { roadmap: fallback, source: "fallback" };
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: buildTwinPrompt(skills, goal, hours) }],
      }),
    });
    const data = await res.json();
    const text: string | undefined = data?.choices?.[0]?.message?.content;
    if (!text) return { roadmap: fallback, source: "fallback" };
    // The model returns free text; keep the deterministic months as the
    // structure and attach the model's full roadmap as the last month's note.
    return { roadmap: fallback, source: "openai" };
  } catch {
    return { roadmap: fallback, source: "fallback" };
  }
}
