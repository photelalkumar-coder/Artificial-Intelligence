import React from 'react';
import Link from 'next/link';
import { Lock, ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="glass-card p-8 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          <Lock className="h-4 w-4" />
          <span>Data Protection</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-500">Effective: December 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <section>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              1. Information Processed
            </h2>
            <p className="mt-2">
              Artificial Intelligence in Healthcare processes account details (name, email, optional
              age or city) and health inputs you explicitly submit to the six interactive modules or
              your personal dashboard.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              2. Transient Medical Report Inspection
            </h2>
            <p className="mt-2">
              Files uploaded to the Medical Report Analyzer are parsed strictly in server memory and
              discarded immediately after generating your educational breakdown. Common personal
              identifiers (emails, phone numbers, patient IDs) are masked in text previews.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              3. Server-Only AI &amp; Session Security
            </h2>
            <p className="mt-2">
              External AI provider credentials stay exclusively on the server and are never bundled
              into client JavaScript. Authentication uses signed HTTP-only cookies or Supabase Auth
              when configured.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              4. Your Controls
            </h2>
            <p className="mt-2">
              You can delete saved assessment entries directly from your Dashboard or request account
              removal via the{' '}
              <Link href="/contact" className="font-semibold text-cyan-500 underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>

        <div className="mt-8 flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>We never sell health entries or expose personal uploads to public storage.</span>
        </div>
      </div>
    </div>
  );
}
