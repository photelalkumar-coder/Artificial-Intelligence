import React from 'react';
import { AlertTriangle, FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="glass-card p-8 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
          <FileText className="h-4 w-4" />
          <span>Platform Guidelines</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          Terms of Service &amp; Medical Disclaimer
        </h1>
        <p className="mt-2 text-xs text-slate-500">Effective: December 2026</p>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <span>
            Artificial Intelligence in Healthcare provides educational health information only.
            Outputs are never a medical diagnosis, prescription, or substitute for licensed medical
            evaluation. Always contact emergency services for urgent symptoms.
          </span>
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <section>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              1. Educational Scope
            </h2>
            <p className="mt-2">
              Symptom guidance, blood pressure classifications, diabetes and heart questionnaires,
              lab term explanations, and Future Disease Story Mode simulations are informational
              aids designed to help users prepare for conversations with qualified clinicians.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              2. Demo Mode Transparency
            </h2>
            <p className="mt-2">
              When external AI credentials are not configured, clearly badged Demo Mode outputs are
              shown using structured educational rules and illustrative metrics.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              3. Responsible Use
            </h2>
            <p className="mt-2">
              Users agree to provide accurate inputs, refrain from uploading files they do not have
              permission to inspect, and verify any health decisions with a licensed professional.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
