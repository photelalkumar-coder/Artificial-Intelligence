'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  FileSearch,
  HeartPulse,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

type PreviewTab = 'telemetry' | 'report' | 'story';

export function HeroDashboardIllustration() {
  const [tab, setTab] = useState<PreviewTab>('telemetry');

  return (
    <div className="relative mx-auto w-full max-w-[580px]">
      {/* Multi-layered Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-cyan-500/30 via-sky-500/15 to-violet-600/30 blur-3xl opacity-85"
      />

      {/* Main Futuristic AI Console */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6"
      >
        {/* Subtle Corner Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl"
        />

        {/* Top Console Header + Interactive Mode Switcher */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-700/60">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-600 text-white shadow-md shadow-cyan-500/25">
              <BrainCircuit className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold tracking-tight text-slate-900 dark:text-white">
                  AI Health Intelligence Console
                </span>
              </div>
              <span className="block text-[10px] text-slate-500 dark:text-cyan-300/75">
                Interactive Demo · Click tabs to preview
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Preview AI Modules"
            className="flex rounded-xl border border-slate-200 bg-slate-100/90 p-1 text-[11px] font-semibold dark:border-slate-700/80 dark:bg-navy-950/80"
          >
            {(
              [
                { id: 'telemetry', label: 'Vitals AI' },
                { id: 'report', label: 'Lab Decoder' },
                { id: 'story', label: '10-Yr Path' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`rounded-lg px-2.5 py-1 transition-all ${
                  tab === item.id
                    ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tab Body */}
        <AnimatePresence mode="wait">
          {tab === 'telemetry' && (
            <motion.div
              key="telemetry"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 space-y-4"
            >
              {/* 3-Column Visual Summary */}
              <div className="grid grid-cols-12 gap-3">
                {/* Circular AI Wellness Ring */}
                <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl border border-cyan-500/20 bg-white/70 p-3.5 text-center dark:bg-navy-900/80">
                  <div className="relative h-20 w-20">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="rgba(148,163,184,0.2)"
                        strokeWidth="9"
                        fill="none"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="url(#heroRingGrad)"
                        strokeWidth="9"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={251.2}
                        initial={{ strokeDashoffset: 251.2 }}
                        animate={{ strokeDashoffset: 251.2 * 0.15 }}
                        transition={{ duration: 1.1, ease: 'easeOut' }}
                      />
                      <defs>
                        <linearGradient id="heroRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#22D3EE" />
                          <stop offset="100%" stopColor="#A78BFA" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                        85
                      </span>
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-cyan-500">
                        Index
                      </span>
                    </div>
                  </div>
                  <span className="mt-1.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    Illustrative Wellness (Demo)
                  </span>
                </div>

                {/* Vitals Stack */}
                <div className="col-span-7 flex flex-col justify-between gap-3">
                  <div className="rounded-2xl border border-cyan-500/20 bg-white/70 p-3.5 dark:bg-navy-900/80">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Resting Blood Pressure
                      </span>
                      <HeartPulse className="h-4 w-4 text-cyan-500" />
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                        118/76 <span className="text-xs font-normal text-slate-400">mmHg</span>
                      </p>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        Optimal
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2.5 dark:border-slate-800 dark:bg-navy-900/80">
                      <p className="text-[10px] text-slate-400">Fasting Glucose</p>
                      <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                        92 <span className="text-[10px] font-normal text-slate-400">mg/dL</span>
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2.5 dark:border-slate-800 dark:bg-navy-900/80">
                      <p className="text-[10px] text-slate-400">Body Temp</p>
                      <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                        98.4 <span className="text-[10px] font-normal text-slate-400">°F</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Crisp Animated ECG Monitor */}
              <div className="rounded-2xl border border-cyan-500/25 bg-[#020817] p-4 text-white shadow-inner">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 font-semibold text-cyan-300">
                    <Activity className="h-3.5 w-3.5" />
                    Neural Telemetry Waveform (Demo)
                  </span>
                  <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                    68 BPM · NORMAL
                  </span>
                </div>
                <svg
                  viewBox="0 0 420 68"
                  className="h-14 w-full overflow-visible"
                  role="img"
                  aria-label="Animated healthcare telemetry waveform illustration"
                >
                  <defs>
                    <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06B6D4" />
                      <stop offset="55%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#A78BFA" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 38 L55 38 L72 38 L82 22 L92 52 L104 10 L116 58 L128 32 L140 38 L210 38 L224 38 L234 22 L244 50 L256 12 L268 56 L279 34 L292 38 L360 38 L375 26 L388 48 L400 38 L420 38"
                    fill="none"
                    stroke="rgba(34, 211, 238, 0.16)"
                    strokeWidth="3"
                  />
                  <motion.path
                    d="M0 38 L55 38 L72 38 L82 22 L92 52 L104 10 L116 58 L128 32 L140 38 L210 38 L224 38 L234 22 L244 50 L256 12 L268 56 L279 34 L292 38 L360 38 L375 26 L388 48 L400 38 L420 38"
                    fill="none"
                    stroke="url(#ecgGrad)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="600"
                    initial={{ strokeDashoffset: 480 }}
                    animate={{ strokeDashoffset: [480, 0, 480] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </svg>
              </div>
            </motion.div>
          )}

          {tab === 'report' && (
            <motion.div
              key="report"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 space-y-3"
            >
              <div className="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <FileSearch className="h-3.5 w-3.5" />
                  Sample Lab Report Decoded (Demo)
                </span>
                <span>PII Masked</span>
              </div>
              {[
                { name: 'Hemoglobin (Hb)', val: '13.8 g/dL', status: 'Normal', tone: 'text-emerald-400' },
                { name: 'Fasting Glucose', val: '104 mg/dL', status: 'Borderline', tone: 'text-amber-400' },
                { name: 'TSH (Thyroid)', val: '2.1 mIU/L', status: 'Normal', tone: 'text-emerald-400' },
                { name: 'LDL Cholesterol', val: '112 mg/dL', status: 'Watch', tone: 'text-amber-400' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white/70 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-navy-900/80"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-100">{row.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-cyan-600 dark:text-cyan-300">{row.val}</span>
                    <span className={`font-semibold ${row.tone}`}>{row.status}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {tab === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 space-y-3"
            >
              <div className="flex items-center gap-1.5 rounded-xl border border-violet-500/25 bg-violet-500/10 px-3.5 py-2 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>Educational Habit Simulation (Non-Predictive)</span>
              </div>
              {[
                { yr: 'Year 1', bar: 'w-[76%]', label: 'Daily 30m walks & 7.5h sleep boost metabolic rhythm' },
                { yr: 'Year 5', bar: 'w-[84%]', label: 'Whole-food fiber supports healthy blood pressure & lipids' },
                { yr: 'Year 10', bar: 'w-[91%]', label: 'Consistent checkups compound long-term vitality' },
              ].map((item) => (
                <div
                  key={item.yr}
                  className="rounded-xl border border-slate-200/80 bg-white/70 p-3 text-xs dark:border-slate-800 dark:bg-navy-900/80"
                >
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-cyan-600 dark:text-cyan-300">{item.yr}</span>
                    <span className="text-[10px] text-slate-400">Wellness Trajectory</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">{item.label}</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className={`h-full ${item.bar} rounded-full bg-gradient-to-r from-cyan-400 to-violet-500`} />
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Non-Overlapping Footer Strip */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200/80 pt-4 text-[11px] dark:border-slate-700/60">
          <div className="flex items-center gap-2 rounded-xl bg-cyan-500/10 px-3 py-2 text-cyan-700 dark:text-cyan-300">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            <span className="font-semibold">Server-Only AI Keys</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span className="font-semibold">Non-Diagnostic Guardrails</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
