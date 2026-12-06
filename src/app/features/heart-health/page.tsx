'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartPulse, Loader2 } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';

interface HeartResponse {
  mode: 'live-ai' | 'demo';
  result: {
    educationalScore: number;
    category: string;
    status: 'low' | 'moderate' | 'elevated';
    explanation: string;
    factorBreakdown: { name: string; score: number }[];
    nextSteps: string[];
  };
}

export default function HeartHealthPage() {
  const [age, setAge] = useState('40');
  const [systolicBp, setSystolicBp] = useState('126');
  const [cholesterolKnown, setCholesterolKnown] = useState<'optimal' | 'borderline' | 'high' | 'unknown'>('optimal');
  const [smokingStatus, setSmokingStatus] = useState<'never' | 'former' | 'current'>('never');
  const [exerciseMinutesPerWeek, setExerciseMinutesPerWeek] = useState('140');
  const [stressLevel, setStressLevel] = useState<'low' | 'moderate' | 'high'>('moderate');
  const [familyHeartHistory, setFamilyHeartHistory] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<HeartResponse | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/heart-health', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age: Number(age),
          systolicBp: Number(systolicBp),
          cholesterolKnown,
          smokingStatus,
          exerciseMinutesPerWeek: Number(exerciseMinutesPerWeek),
          stressLevel,
          familyHeartHistory,
        }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || 'Could not compute heart health check.');
      else setData(json);
    } catch {
      setError('Network error evaluating cardiovascular wellness.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Module 04 · Cardio Education"
      title="Heart Health Assessment"
      subtitle="Collect cardiovascular wellness inputs to explore modifiable heart factors and receive educational next steps."
      mode={data?.mode}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={onSubmit} className="glass-card space-y-4 p-6 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="hh-age" className="mb-1.5 block text-xs font-semibold">
                Age (years)
              </label>
              <input
                id="hh-age"
                type="number"
                required
                min={18}
                max={110}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="hh-bp" className="mb-1.5 block text-xs font-semibold">
                Typical Systolic BP
              </label>
              <input
                id="hh-bp"
                type="number"
                required
                min={80}
                max={240}
                value={systolicBp}
                onChange={(e) => setSystolicBp(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="hh-chol" className="mb-1.5 block text-xs font-semibold">
                Cholesterol Awareness
              </label>
              <select
                id="hh-chol"
                value={cholesterolKnown}
                onChange={(e) =>
                  setCholesterolKnown(e.target.value as 'optimal' | 'borderline' | 'high' | 'unknown')
                }
                className="input-field"
              >
                <option value="optimal">In healthy range</option>
                <option value="borderline">Mildly borderline</option>
                <option value="high">Elevated</option>
                <option value="unknown">Not checked recently</option>
              </select>
            </div>
            <div>
              <label htmlFor="hh-smoke" className="mb-1.5 block text-xs font-semibold">
                Tobacco / Smoking
              </label>
              <select
                id="hh-smoke"
                value={smokingStatus}
                onChange={(e) => setSmokingStatus(e.target.value as 'never' | 'former' | 'current')}
                className="input-field"
              >
                <option value="never">Never smoked</option>
                <option value="former">Former smoker</option>
                <option value="current">Current smoker</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="hh-ex" className="mb-1.5 block text-xs font-semibold">
                Weekly Exercise (min)
              </label>
              <input
                id="hh-ex"
                type="number"
                min={0}
                max={1000}
                value={exerciseMinutesPerWeek}
                onChange={(e) => setExerciseMinutesPerWeek(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="hh-stress" className="mb-1.5 block text-xs font-semibold">
                Daily Stress Level
              </label>
              <select
                id="hh-stress"
                value={stressLevel}
                onChange={(e) => setStressLevel(e.target.value as 'low' | 'moderate' | 'high')}
                className="input-field"
              >
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs">
            <input
              type="checkbox"
              checked={familyHeartHistory}
              onChange={(e) => setFamilyHeartHistory(e.target.checked)}
              className="h-4 w-4 rounded accent-cyan-500"
            />
            <span>Family history of early heart conditions</span>
          </label>

          {error && (
            <p role="alert" className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-500">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <HeartPulse className="h-4 w-4" />}
            <span>{loading ? 'Analyzing Cardio Factors...' : 'Generate Heart Health Report'}</span>
          </button>
        </form>

        <div className="lg:col-span-7">
          {!data ? (
            <div className="glass-card flex h-full min-h-[360px] flex-col items-center justify-center p-8 text-center">
              <HeartPulse className="h-12 w-12 text-rose-500/70" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Cardiovascular Wellness Breakdown
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Enter your blood pressure, activity, and lifestyle profile to view an educational
                factor breakdown chart and preventive plan.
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
                    Educational Attention Index
                  </span>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {data.result.category}
                  </h2>
                </div>
                <SaveToDashboardButton
                  type="heart-health"
                  title="Heart Health Assessment"
                  summary={data.result.explanation}
                  riskLabel={data.result.category}
                  status={data.result.status}
                  mode={data.mode}
                  details={{ educationalScore: data.result.educationalScore }}
                />
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
                <div className="font-display text-4xl font-extrabold gradient-text">
                  {data.result.educationalScore}
                  <span className="text-sm font-normal text-slate-400"> / 100</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {data.result.explanation}
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Contributing Modifiable &amp; Clinical Factors (Higher = More Focus)
                </h3>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.result.factorBreakdown}>
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0B1730',
                          borderColor: 'rgba(34,211,238,0.25)',
                          borderRadius: '12px',
                          color: '#F8FAFC',
                        }}
                      />
                      <Bar dataKey="score" fill="#06B6D4" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Recommended Next Steps
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {data.result.nextSteps.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </FeatureShell>
  );
}
