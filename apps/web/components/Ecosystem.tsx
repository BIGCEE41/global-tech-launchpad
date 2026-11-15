"use client";

import { motion } from "framer-motion";

// The Launchpad Ecosystem™ — six pillars, one outcome: hired.
const PILLARS = [
  {
    name: "Discover",
    tool: "AI Career Twin™",
    desc: "Finds your best career path, skill gaps, timeline, salary potential and certifications.",
    href: "/career-twin",
  },
  {
    name: "Learn",
    tool: "Launchpad Academy™",
    desc: "Interactive learning in AI, Cloud, Software Development and Cybersecurity — every lesson is Learn, Practice, Quiz, Project.",
    href: "/learning",
  },
  {
    name: "Build",
    tool: "ProjectForge™",
    desc: "AI-generated projects for your goal — Azure VM Deployment, Cloud Monitoring Dashboard, Terraform Infrastructure.",
    href: "/marketplace",
  },
  {
    name: "Prove",
    tool: "Certificates™",
    desc: "Launchpad AI Associate, Cloud Associate and Software Professional — verified by employers with QR codes.",
    href: "/certificates",
  },
  {
    name: "Showcase",
    tool: "Portfolio Builder™",
    desc: "Your professional showcase: skills, projects, certificates and Launchpad Score™ in one link.",
    href: "/profile",
  },
  {
    name: "Get Hired",
    tool: "Launchpad Hiring Network™",
    desc: "Companies search talent, verify certificates, view portfolios and invite interviews.",
    href: "/employers",
  },
];

export default function Ecosystem() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold text-white">
        The Launchpad Ecosystem™
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-white/60">
        Go from beginner to hired AI Engineer, Cloud Engineer, or Software
        Developer with AI-powered career guidance, hands-on projects,
        certifications, and employer connections.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PILLARS.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.href}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white hover:border-[#0078D4]"
          >
            <div className="text-sm text-[#00E5FF]">Pillar {i + 1}: {p.name}</div>
            <div className="mt-1 text-xl font-bold">{p.tool}</div>
            <p className="mt-2 text-sm text-white/60">{p.desc}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
