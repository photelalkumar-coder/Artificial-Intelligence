'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Droplets, Loader2, ShieldAlert } from 'lucide-react';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';

interface DiabetesResponse {
  mode: 'live-ai' | 'demo';
  result: {
    score: number;
    maxScore: number;
    bmi: number;
    riskCategory: string;
    status: 'low' | 'moderate' | 'elevated';
    summary: string;
    factors: { factor: string; impact: number; note: string }[];
    recommendations: string[];
    nonDiagnosisNotice: string;
  };
}

export default function DiabetesRiskPage() {
  const [age, setAge] = useState('38');
  const [heightCm, setHeightCm] = useState('172');
  const [weightKg, setWeightKg] = useState('76');
  const [familyHistory, setFamilyHistory] = useState<'none' | 'extended' | 'immediate'>('extended');
  const [physicalActivity, setPhysicalActivity] = useState<'high' | 'moderate' | 'low'>('moderate');
  const [dietQuality, setDietQuality] = useState<'balanced' | 'mixed' | 'high-sugar'>('mixed');
  const [highBpHistory, setHighBpHistory] = useState(false);
  const [highGlucoseHistory, setHighGlucoseHistory] = useState(false);
  const [thirstOrFatigue, setThirstOrFatigue] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<DiabetesResponse | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/diabetes-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age: Number(age),
          heightCm: Number(heightCm),
          weightKg: Number(weightKg),
          familyHistory,
          physicalActivity,
          dietQuality,
          highBpHistory,
          highGlucoseHistory,
          thirstOrFatigue,
        }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || 'Could not compute assessment.');
      else setData(json);
    } catch {
      setError('Network error submitting questionnaire.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Module 03 · Metabolic Wellness"
      title="Diabetes Risk Assessment"
      subtitle="Complete this interactive educational questionnaire to estimate general metabolic risk factors and learn preventive steps."
      mode={data?.mode}
      customNotice={data?.result.nonDiagnosisNotice}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={onSubmit} className="glass-card space-y-4 p-6 lg:col-span-5">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="dm-age" className="mb-1.5 block text-xs font-semibold">
                Age
              </label>
              <input
                id="dm-age"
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
              <label htmlFor="dm-ht" className="mb-1.5 block text-xs font-semibold">
                Height (cm)
              </label>
              <input
                id="dm-ht"
                type="number"
                required
                min={100}
                max={240}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="dm-wt" className="mb-1.5 block text-xs font-semibold">
                Weight (kg)
              </label>
              <input
                id="dm-wt"
                type="number"
                required
                min={30}
                max={250}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="dm-fam" className="mb-1.5 block text-xs font-semibold">
              Family History of Diabetes
            </label>
            <select
              id="dm-fam"
              value={familyHistory}
              onChange={(e) => setFamilyHistory(e.target.value as 'none' | 'extended' | 'immediate')}
              className="input-field"
            >
              <option value="none">No known family history</option>
              <option value="extended">Extended relative (grandparent / aunt / uncle)</option>
              <option value="immediate">Immediate family (parent or sibling)</option>
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="dm-act" className="mb-1.5 block text-xs font-semibold">
                Weekly Activity
              </label>
              <select
                id="dm-act"
                value={physicalActivity}
                onChange={(e) => setPhysicalActivity(e.target.value as 'high' | 'moderate' | 'low')}
                className="input-field"
              >
                <option value="high">Active (150+ min/wk)</option>
                <option value="moderate">Moderate (60–149 min/wk)</option>
                <option value="low">Mostly sedentary</option>
              </select>
            </div>
            <div>
              <label htmlFor="dm-diet" className="mb-1.5 block text-xs font-semibold">
                Typical Diet Pattern
              </label>
              <select
                id="dm-diet"
                value={dietQuality}
                onChange={(e) => setDietQuality(e.target.value as 'balanced' | 'mixed' | 'high-sugar')}
                className="input-field"
              >
                <option value="balanced">Whole-food &amp; high fiber</option>
                <option value="mixed">Mixed everyday meals</option>
                <option value="high-sugar">Frequent sweets / refined carbs</option>
              </select>
            </div>
          </div>

          <div className="space-y-2.5 pt-1 text-xs">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={highBpHistory}
                onChange={(e) => setHighBpHistory(e.target.checked)}
                className="h-4 w-4 rounded accent-cyan-500"
              />
              <span>History of elevated blood pressure</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={highGlucoseHistory}
                onChange={(e) => setHighGlucoseHistory(e.target.checked)}
                className="h-4 w-4 rounded accent-cyan-500"
              />
              <span>Previously told blood sugar was borderline or high</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={thirstOrFatigue}
                onChange={(e) => setThirstOrFatigue(e.target.checked)}
                className="h-4 w-4 rounded accent-cyan-500"
              />
              <span>Noticing unusual thirst or post-meal fatigue</span>
            </label>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-500">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Droplets className="h-4 w-4" />}
            <span>{loading ? 'Calculating Screening...' : 'Calculate Educational Risk'}</span>
          </button>
        </form>

        <div className="lg:col-span-7">
          {!data ? (
            <div className="glass-card flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
              <Droplets className="h-12 w-12 text-violet-500/70" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Interactive Metabolic Screening
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Complete the questionnaire to see your calculated BMI, estimated educational risk
                tier, and actionable lifestyle habits.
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
                  <span className="text-xs font-semibold uppercase text-violet-500">
                    Estimated Category
                  </span>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {data.result.riskCategory}
                  </h2>
                </div>
                <SaveToDashboardButton
                  type="diabetes-risk"
                  title="Diabetes Risk Assessment"
                  summary={data.result.summary}
                  riskLabel={data.result.riskCategory}
                  status={data.result.status}
                  mode={data.mode}
                  details={{ score: data.result.score, bmi: data.result.bmi }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
                  <p className="text-xs text-slate-500">Screening Index</p>
                  <p className="mt-1 font-display text-3xl font-extrabold gradient-text">
                    {data.result.score} / {data.result.maxScore}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
                  <p className="text-xs text-slate-500">Calculated BMI</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                    {data.result.bmi} <span className="text-xs font-normal text-slate-400">kg/m²</span>
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {data.result.summary}
              </p>

              <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
                <span>{data.result.nonDiagnosisNotice}</span>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Preventive Wellness Steps
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {data.result.recommendations.map((r) => (
                    <li key={r}>• {r}</li>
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
