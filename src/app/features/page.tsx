'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Bot,
  Droplets,
  FileSearch,
  HeartPulse,
  Pill,
  Scale,
  Search,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { MedicalNotice } from '@/components/shared/MedicalNotice';
import { HEALTH_TOOLS, type ToolTier } from '@/lib/toolsCatalog';

const slugIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'symptom-checker': Stethoscope,
  'blood-pressure': Activity,
  'bmi-wellness': Scale,
  'report-analyzer': FileSearch,
  'ai-assistant': Bot,
  'diabetes-risk': Droplets,
  'heart-health': HeartPulse,
  'interaction-checker': Pill,
  'future-story': TrendingUp,
};

export default function FeaturesOverviewPage() {
  const { language, t } = useApp();
  const [filter, setFilter] = useState('');
  const [tier, setTier] = useState<'all' | ToolTier>('all');

  const filtered = HEALTH_TOOLS.filter((item) => {
    const matchesTier = tier === 'all' || item.tier === tier;
    const q = filter.toLowerCase();
    const matchesText =
      item.title.toLowerCase().includes(q) ||
      item.short.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q);
    return matchesTier && matchesText;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Basic to Advanced Care Suite
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            9 Intelligent Healthcare Tools
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            From quick everyday vitals &amp; BMI checks to advanced PDF lab decoding, pharmacology
            awareness, and 10-year wellness simulations.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white/80 p-1 text-xs font-semibold dark:border-slate-700 dark:bg-navy-900">
            {(
              [
                { id: 'all', label: 'All (9)' },
                { id: 'basic', label: 'Basic Care (3)' },
                { id: 'advanced', label: 'Advanced AI (6)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTier(opt.id)}
                className={`rounded-lg px-3 py-1.5 transition-all ${
                  tier === opt.id
                    ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search tools..."
              aria-label="Filter AI healthcare tools"
              className="input-field pl-10"
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <MedicalNotice />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => {
          const Icon = slugIcons[item.slug] || Sparkles;
          return (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="glass-card group flex flex-col justify-between p-6 hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-lg`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        item.tier === 'basic'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                      }`}
                    >
                      {item.tier === 'basic' ? 'Basic' : 'Advanced AI'}
                    </span>
                    <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                      {item.tag}
                    </span>
                  </div>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'hi' ? item.titleHi : item.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {language === 'hi' ? item.shortHi : item.short}
                </p>
              </div>
              <Link href={item.href} className="btn-primary mt-6 w-full">
                <span>{t.features.launch}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
