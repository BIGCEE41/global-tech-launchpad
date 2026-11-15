import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="Global Tech Launchpad" width={32} height={32} />
            <span className="font-display text-base font-bold">Global Tech Launchpad</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-slate-400">
            Learn. Build. Launch.
          </p>
          <p className="mt-1 max-w-xs text-sm text-slate-400">
            Learn tech from zero, anywhere in the world — and launch your career.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <h4 className="font-semibold text-slate-200">Product</h4>
            <ul className="mt-3 space-y-2 text-slate-400">
              <li><a href="#paths" className="hover:text-white">Learning paths</a></li>
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="/mentor" className="hover:text-white">AI Mentor</a></li>
              <li><a href="/resume-analyzer" className="hover:text-white">Resume Analyzer</a></li>
              <li><a href="/interview-coach" className="hover:text-white">Interview Coach</a></li>
              <li><a href="/community" className="hover:text-white">Community</a></li>
              <li><a href="/marketplace" className="hover:text-white">Marketplace</a></li>
              <li><a href="/jobs" className="hover:text-white">Job Board</a></li>
              <li><a href="/employers" className="hover:text-white">Employer Hub</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200">Company</h4>
            <ul className="mt-3 space-y-2 text-slate-400">
              <li><a href="/about" className="hover:text-white">About</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
              <li><a href="/privacy" className="hover:text-white">Privacy</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © 2026 Global Tech Launchpad — v1.0
      </div>
    </footer>
  );
}
