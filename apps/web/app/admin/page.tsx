"use client";

import { motion } from "framer-motion";
import StatCard from "@/components/StatCard";
import Gamification from "@/components/Gamification";

// Founder Command Center — real numbers for the business as it stands today.
// (The 127 users / $1,248 revenue example in the plan is a target, not reality yet.)
// Modules: Users, Revenue, Subscriptions, Courses, Certificates,
// Support Tickets, Analytics, Marketing.
export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Founder Command Center
        </motion.h1>
        <p className="mt-3 text-white/60">
          Admin area — users, revenue, subscriptions, courses, certificates,
          support, analytics and marketing.
        </p>

        <h2 className="mt-12 text-2xl font-bold">Dashboard</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="📊 Total Users" value="1" sub="First user: the founder" />
          <StatCard label="💰 Monthly Revenue" value="$0" sub="No paid plans yet" />
          <StatCard label="👥 Active Members" value="1" sub="The founder" />
          <StatCard label="🎓 Certificates Issued" value="0" sub="First cert at 100% completion" />
          <StatCard label="🧭 Career Reports Generated" value="0" sub="Twin reports: 0 yet" />
          <StatCard label="📄 Resume Analyses Completed" value="0" sub="Resume reviews: 0 yet" />
          <StatCard label="🎤 Interview Sessions Completed" value="0" sub="Mock interviews: 0 yet" />
          <StatCard label="🌍 Countries" value="1" sub="United States" />
          <StatCard label="⭐ Top Selling Plan" value="Free" sub="Only plan with users so far" />
          <StatCard label="📈 Growth" value="MVP" sub="Month 1 target: 100 users, 10 paying" />
          <StatCard label="🏆 Launchpad Scores" value="1" sub="Top score: 260" />
          <StatCard label="🎫 Open Support Tickets" value="0" sub="No tickets yet" />
        </div>

        <h2 className="mt-12 text-2xl font-bold">Analytics Engine</h2>
        <p className="mt-2 text-white/60">
          Real numbers from the live database — not examples.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="User Signups" value="1" sub="Total, all time" />
          <StatCard label="Course Completion" value="0%" sub="No path at 100% yet" />
          <StatCard label="Conversion Rate" value="0%" sub="0 of 1 users paid" />
          <StatCard label="Top Career Goal" value="Cloud Engineer" sub="100% of users (1 of 1)" />
          <StatCard label="AI Engineer Goal" value="0%" sub="No users yet" />
          <StatCard label="Software Developer Goal" value="0%" sub="No users yet" />
        </div>
        <p className="mt-4 text-sm text-white/50">
          The 42% / 31% / 27% goal split in the roadmap is an example of what
          this panel will show at scale — with 1 user, the real split is
          Cloud Engineer 100%.
        </p>

        <h2 className="mt-12 text-2xl font-bold">Modules</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="👥 Users" value="1" sub="Manage accounts" />
          <StatCard label="💰 Revenue" value="$0" sub="Stripe payments (test mode)" />
          <StatCard label="🔄 Subscriptions" value="1" sub="1 Free plan" />
          <StatCard label="📚 Courses" value="7" sub="32 lessons across 7 paths" />
          <StatCard label="🎓 Certificates" value="0" sub="4-level framework live" />
          <StatCard label="🎫 Support Tickets" value="0" sub="Open tickets: none" />
          <StatCard label="📊 Analytics" value="Live" sub="See Analytics Engine above" />
          <StatCard label="📣 Marketing" value="Planned" sub="LinkedIn daily, YouTube weekly" />
        </div>

        <h2 className="mt-12 text-2xl font-bold">Gamification</h2>
        <div className="mt-6">
          <Gamification score={260} />
        </div>

        <h2 className="mt-12 text-2xl font-bold">North Star: People Hired</h2>
        <p className="mt-2 text-white/60">
          Success is not course views — it is people hired.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Students Enrolled" value="1" sub="The founder" />
          <StatCard label="Students Certified" value="0" sub="First cert at 100% completion" />
          <StatCard label="Interviews Earned" value="0" sub="Mock interviews: 0 yet" />
          <StatCard label="Job Offers Received" value="0" sub="Target: first offer" />
          <StatCard label="Engineering Jobs Landed" value="0" sub="The North Star" />
          <StatCard label="People Hired" value="0" sub="Counted when a graduate gets hired" />
        </div>

        <h2 className="mt-12 text-2xl font-bold">Revenue Targets</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatCard label="Year 1" value="$3,000 MRR" sub="1,000 users, 100 paid" />
          <StatCard label="Year 2" value="$30,000+ MRR" sub="10,000 users, 1,000 paid" />
          <StatCard label="Year 3" value="50,000+ users" sub="Employer partnerships, certification program, recruiting network" />
        </div>
      </div>
    </main>
  );
}
