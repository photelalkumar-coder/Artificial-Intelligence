'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';

interface StoryResponse {
  mode: 'live-ai' | 'demo';
  result: {
    habitIndex: number;
    projection: {
      horizon: string;
      currentPath: number;
      improvedHabits: number;
      unmanagedStrain: number;
    }[];
    chapters: { stage: string; insight: string }[];
    disclaimer: string;
  };
}

export default function FutureStoryPage() {
  const [exerciseDays, setExerciseDays] = useState(4);
  const [sleepHours, setSleepHours] = useState(7);
  const [dietScore, setDietScore] = useState(7);
  const [stressLevel, setStressLevel] = useState(5);
  const [hydrationLiters, setHydrationLiters] = useState(2.2);
  const [tobaccoFree, setTobaccoFree] = useState(true);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<StoryResponse | null>(null);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/future-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exerciseDays,
          sleepHours,
          dietScore,
          stressLevel,
          hydrationLiters,
          tobaccoFree,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Module 06 · Interactive Educational Timeline"
      title="Future Disease Story Mode"
      subtitle="Explore how everyday lifestyle habits may shape long-term wellness trajectories through visual timelines and scenarios — strictly educational, never predicting individual disease."
      mode={data?.mode}
      customNotice={
        data?.result.disclaimer ||
        'Educational Simulation Only: Shows general population wellness concepts over time. It never predicts any individual’s future disease with certainty.'
      }
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="glass-card space-y-5 p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Adjust Lifestyle Scenario
            </h2>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setExerciseDays(5);
                  setSleepHours(8);
                  setDietScore(9);
                  setStressLevel(3);
                  setTobaccoFree(true);
                }}
                className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300"
              >
                Optimal
              </button>
              <button
                type="button"
                onClick={() => {
                  setExerciseDays(1);
                  setSleepHours(5);
                  setDietScore(4);
                  setStressLevel(8);
                  setTobaccoFree(false);
                }}
                className="rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300"
              >
                High Strain
              </button>
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <span>Exercise Days / Week</span>
              <span className="text-cyan-500">{exerciseDays} days</span>
            </div>
            <input
              type="range"
              min={0}
              max={7}
              value={exerciseDays}
              onChange={(e) => setExerciseDays(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <span>Nightly Sleep</span>
              <span className="text-cyan-500">{sleepHours} hrs</span>
            </div>
            <input
              type="range"
              min={4}
              max={10}
              step={0.5}
              value={sleepHours}
              onChange={(e) => setSleepHours(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <span>Balanced Nutrition Quality</span>
              <span className="text-cyan-500">{dietScore} / 10</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={dietScore}
              onChange={(e) => setDietScore(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <span>Daily Stress Load</span>
              <span className="text-violet-400">{stressLevel} / 10</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={stressLevel}
              onChange={(e) => setStressLevel(Number(e.target.value))}
              className="w-full accent-violet-500"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold">
              <span>Daily Hydration</span>
              <span className="text-cyan-500">{hydrationLiters} L</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.5}
              step={0.1}
              value={hydrationLiters}
              onChange={(e) => setHydrationLiters(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium">
            <input
              type="checkbox"
              checked={tobaccoFree}
              onChange={(e) => setTobaccoFree(e.target.checked)}
              className="h-4 w-4 rounded accent-cyan-500"
            />
            <span>Tobacco-free lifestyle</span>
          </label>

          <button type="button" onClick={runSimulation} disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>{loading ? 'Generating Story...' : 'Simulate 10-Year Story Timeline'}</span>
          </button>
        </div>

        <div className="lg:col-span-7">
          {!data ? (
            <div className="glass-card flex h-full min-h-[380px] flex-col items-center justify-center p-8 text-center">
              <TrendingUp className="h-12 w-12 text-violet-500/70" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Interactive Wellness Trajectory
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Adjust the lifestyle sliders on the left and click Simulate to compare 1-, 5-, and
                10-year illustrative habit scenarios.
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card space-y-6 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase text-cyan-500">
                    Illustrative Habit Index
                  </span>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {data.result.habitIndex} / 100 Baseline Wellness
                  </h2>
                </div>
                <SaveToDashboardButton
                  type="future-story"
                  title="Future Wellness Story Simulation"
                  summary={`Habit Index ${data.result.habitIndex}/100 (${exerciseDays}d/wk exercise, ${sleepHours}h sleep)`}
                  riskLabel="Educational Simulation"
                  status="info"
                  mode={data.mode}
                  details={{ habitIndex: data.result.habitIndex }}
                />
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.result.projection}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                    <XAxis dataKey="horizon" tick={{ fontSize: 12, fill: '#94A3B8' }} />
                    <YAxis domain={[20, 100]} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0B1730',
                        borderColor: 'rgba(34,211,238,0.25)',
                        borderRadius: '12px',
                        color: '#F8FAFC',
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="improvedHabits"
                      name="Enhanced Habits Scenario"
                      stroke="#10B981"
                      fill="rgba(16,185,129,0.18)"
                      strokeWidth={2.5}
                    />
                    <Area
                      type="monotone"
                      dataKey="currentPath"
                      name="Current Routine Scenario"
                      stroke="#06B6D4"
                      fill="rgba(6,182,212,0.18)"
                      strokeWidth={2.5}
                    />
                    <Area
                      type="monotone"
                      dataKey="unmanagedStrain"
                      name="Higher Strain Scenario"
                      stroke="#A78BFA"
                      fill="rgba(167,139,250,0.14)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3">
                {data.result.chapters.map((ch, idx) => (
                  <div
                    key={ch.stage}
                    className="relative rounded-xl border border-slate-200/80 bg-white/60 p-4 pl-5 dark:border-slate-800 dark:bg-navy-900/60"
                  >
                    <span className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-gradient-to-b from-cyan-400 to-violet-500" />
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      Chapter {idx + 1} · {ch.stage}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      {ch.insight}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </FeatureShell>
  );
}
