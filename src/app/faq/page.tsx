'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: 'Does Artificial Intelligence in Healthcare provide medical diagnoses?',
    a: 'No. Every tool on this platform is strictly for general health education and decision support. Only a licensed clinician can evaluate your full medical history, examine you, and provide a diagnosis or treatment plan.',
  },
  {
    q: 'How do Live AI Mode and Demo Mode work?',
    a: 'All AI requests run securely through Next.js backend routes. When GEMINI_API_KEY or OPENAI_API_KEY is configured in server environment variables, those providers power the analysis. When no key is configured, the platform switches transparently to clearly labelled Demo Mode with structured educational rules—never presenting fake responses as live clinical analysis.',
  },
  {
    q: 'Are my uploaded medical reports stored or shared?',
    a: 'No raw uploaded PDF or image files are saved to disk or shared with third parties. Files are inspected transiently in server memory, common personal identifiers (such as phone numbers, emails, or patient IDs) are redacted in previews, and only optional summary records are saved if you click Save to Dashboard.',
  },
  {
    q: 'Are API keys ever exposed in the browser?',
    a: 'Never. All AI keys and signing secrets stay strictly in server-only modules and API route handlers, never prefixed with NEXT_PUBLIC_.',
  },
  {
    q: 'Can I switch between English and Hindi or Light and Dark mode?',
    a: 'Yes! Use the EN / हिन्दी toggle and the Sun / Moon theme button in the top navigation bar at any time. Your preferences are saved automatically.',
  },
  {
    q: 'What does the Future Disease Story Mode do?',
    a: 'It is an interactive educational simulation showing how everyday habits such as sleep, movement, stress, and nutrition can influence long-term wellness trends over 1, 5, and 10 years. It never predicts individual disease outcomes with certainty.',
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [query, setQuery] = useState('');

  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
          <HelpCircle className="h-3.5 w-3.5" />
          Knowledge Center
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Everything you need to know about privacy, clinical guardrails, and how our AI modules work.
        </p>
      </div>

      <div className="relative mt-8">
        <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions..."
          aria-label="Search FAQs"
          className="input-field pl-10"
        />
      </div>

      <div className="mt-8 space-y-3">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="glass-card overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-cyan-500 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-slate-200/70 dark:border-slate-800"
                  >
                    <p className="px-5 py-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
