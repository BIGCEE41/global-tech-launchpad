"use client";

// About — the mission, the problem, the promise, the founder.
// Real numbers only.
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold sm:text-5xl">About Global Tech Launchpad</h1>
        <p className="mt-6 text-lg text-white/80">
          Global Tech Launchpad exists to help anyone, anywhere, launch a
          successful career in technology.
        </p>
        <h2 className="mt-10 text-2xl font-bold">The problem</h2>
        <p className="mt-3 text-white/70">
          Most platforms sell courses. Courses don&apos;t get people hired.
          Learners finish courses with no roadmap, no portfolio, no interview
          practice, and no employer connections.
        </p>
        <h2 className="mt-10 text-2xl font-bold">What we do differently</h2>
        <p className="mt-3 text-white/70">
          We combine AI-powered career guidance, personalized learning
          roadmaps, hands-on projects, portfolio development, resume
          optimization, interview preparation, certifications, and employer
          connections into a single career transformation system. Every
          feature is designed to move users from beginner to job-ready
          professional in AI, Cloud Engineering, Software Development, and
          related technology fields.
        </p>
        <h2 className="mt-10 text-2xl font-bold">Our promise</h2>
        <p className="mt-3 text-lg font-semibold text-[#00E5FF]">
          Go from beginner to hired AI Engineer, Cloud Engineer, or Software
          Developer with AI-powered career guidance, hands-on projects,
          certifications, and employer connections.
        </p>
        <p className="mt-3 text-white/70">Learn. Build. Launch.</p>
        <h2 className="mt-10 text-2xl font-bold">The founder</h2>
        <p className="mt-3 text-white/70">
          Chauncey Rutledge — Per Scholas AI Prompt Engineering certificate,
          builder of Deallens (sales intelligence agent), a WhatsApp sales
          chatbot, and a RAG-powered PDF handbook chat. He built this platform
          because he is the learner it is for: from zero to job-ready, with
          proof at every step.
        </p>
        <h2 className="mt-10 text-2xl font-bold">Where we are today</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-white/70">
          <li>MVP built and live — all Day 1 features working.</li>
          <li>1 user (the founder), $0 revenue so far — pre-launch.</li>
          <li>7 learning paths, 34 lessons, 3 career tracks.</li>
          <li>Launchpad Score™, AI Career Twin™, Resume Analyzer™ and
            Interview Coach™ all live.</li>
        </ul>
      </div>
    </main>
  );
}
