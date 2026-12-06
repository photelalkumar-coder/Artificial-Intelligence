'use client';

import React from 'react';
import Link from 'next/link';
import { BrainCircuit, HeartHandshake, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

export default function AboutPage() {
  const { t } = useApp();

  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Clinical Safety First',
      desc: 'Every module separates general educational insights from medical diagnosis and always surfaces urgent warning signs.',
    },
    {
      icon: Lock,
      title: 'Privacy-By-Design Architecture',
      desc: 'Uploaded documents are parsed transiently in memory with automatic identifier masking and zero exposure of AI keys on the client.',
    },
    {
      icon: BrainCircuit,
      title: 'Transparent AI & Demo Modes',
      desc: 'When server-side Gemini or OpenAI credentials are present, responses use live AI; otherwise, the platform runs clearly labelled educational logic.',
    },
    {
      icon: HeartHandshake,
      title: 'Human-Centered Design',
      desc: 'Available in English and Hindi with high-contrast dark and light themes so individuals and caregivers can navigate effortlessly.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          About Our Platform
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {t.brandName}
        </h1>
        <p className="mt-2 text-sm font-semibold text-violet-600 dark:text-violet-300">
          {t.tagline}
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          We build responsible digital health tools that translate complex symptoms, vitals, and lab
          metrics into plain, approachable language—helping people prepare better questions for
          licensed physicians.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="glass-card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                {p.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {p.desc}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 glass-card flex flex-col items-center justify-between gap-4 p-8 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Explore Our Interactive Tools
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Try the Symptom Checker, Medical Report Analyzer, or Personal Health Dashboard.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/features" className="btn-primary">
            Explore AI Features
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
