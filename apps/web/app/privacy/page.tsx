import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Lock, Database, Mail } from "lucide-react";

export default function PublicPrivacyPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans selection:bg-[var(--accent-color)]/30">
      <nav className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border-color)] px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <ArrowLeft
              size={18}
              className="text-[var(--text-secondary)] group-hover:text-[var(--accent-color)] transition-colors"
            />
            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">
              Back to Home
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xl font-black italic uppercase tracking-tighter text-[var(--text-primary)]">
              grit.io
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)]" />
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-20 space-y-16">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">
            Privacy <br />
            Policy
          </h1>
          <p className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.5em] ml-1">
            Last Updated: December 2026
          </p>
        </div>

        <div className="space-y-12">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Database size={20} className="text-indigo-500" />
              <h2 className="text-xl font-black uppercase italic tracking-tight">
                1. Data We Collect
              </h2>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
              We store only the information required to run your workspace: your
              account email, profile name, and the habits, study tracks, notes,
              and project plans you create.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Lock size={20} className="text-emerald-500" />
              <h2 className="text-xl font-black uppercase italic tracking-tight">
                2. Security & Sync
              </h2>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
              Authentication and database synchronization between Web, Desktop,
              and Mobile are protected over HTTPS with token-based session
              verification. We never sell or share your personal data with third
              parties.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Shield size={20} className="text-amber-500" />
              <h2 className="text-xl font-black uppercase italic tracking-tight">
                3. Account Deletion
              </h2>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
              You may request permanent deletion of your account and associated
              data at any time via Support.
            </p>
          </section>
        </div>

        <div className="pt-20 border-t border-[var(--border-color)] flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-4">
            <p className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">
              Privacy questions?
            </p>
            <a
              href="mailto:dogritorquit@gmail.com"
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl flex items-center justify-center group-hover:border-rose-500 transition-colors">
                <Mail size={18} className="text-rose-500" />
              </div>
              <span className="text-xs font-black uppercase text-[var(--text-primary)]">
                dogritorquit@gmail.com
              </span>
            </a>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--text-secondary)] opacity-40 italic">
              © {currentYear} grit.io // CREATED BY DHRUV KRISHNA
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
