'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Plus, Sparkles, Stethoscope, X } from 'lucide-react';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';
import { useApp } from '@/components/providers/AppProvider';

const COMMON_SYMPTOMS = [
  'Fever',
  'Headache',
  'Cough',
  'Fatigue',
  'Sore Throat',
  'Nausea',
  'Dizziness',
  'Body Aches',
  'Shortness of Breath',
  'Chest Pain',
];

interface SymptomResponse {
  mode: 'live-ai' | 'demo';
  disclaimer: string;
  result: {
    urgencyLevel: string;
    summary: string;
    possibleCauses: { name: string; likelihood: string; explanation: string }[];
    nextSteps: string[];
    redFlags: string[];
    questionsForDoctor: string[];
  };
}

export default function SymptomCheckerPage() {
  const { language, t } = useApp();
  const [selected, setSelected] = useState<string[]>(['Fever', 'Fatigue']);
  const [customInput, setCustomInput] = useState('');
  const [duration, setDuration] = useState('2-3 days');
  const [severity, setSeverity] = useState<'mild' | 'moderate' | 'severe'>('mild');
  const [age, setAge] = useState('32');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<SymptomResponse | null>(null);

  const toggleSymptom = (sym: string) => {
    setSelected((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const addCustom = () => {
    const val = customInput.trim();
    if (val && !selected.includes(val)) {
      setSelected((prev) => [...prev, val]);
      setCustomInput('');
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selected.length === 0) {
      setError('Please select or add at least one symptom.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/symptom-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: selected,
          duration,
          severity,
          age: age ? Number(age) : undefined,
          notes,
          language,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Could not analyze symptoms.');
      } else {
        setData(json);
      }
    } catch {
      setError('Network error while contacting server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Module 01 · Triage Education"
      title="AI Symptom Checker"
      subtitle="Enter symptoms to receive structured general health information, possible educational causes, and safe next steps to prepare for a medical consultation."
      mode={data?.mode}
      customNotice={data?.disclaimer}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={handleAnalyze} className="glass-card space-y-5 p-6 lg:col-span-5">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Select Common Symptoms
            </label>
            <div className="flex flex-wrap gap-2">
              {COMMON_SYMPTOMS.map((sym) => {
                const active = selected.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleSymptom(sym)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        : 'border-slate-300 bg-white/60 text-slate-600 hover:border-cyan-400/50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300'
                    }`}
                  >
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="custom-sym" className="mb-1.5 block text-xs font-semibold">
              Add Another Symptom
            </label>
            <div className="flex gap-2">
              <input
                id="custom-sym"
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="e.g., Nasal congestion"
                className="input-field"
              />
              <button type="button" onClick={addCustom} className="btn-secondary shrink-0 !px-3.5">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {selected.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selected.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 rounded-lg bg-violet-500/15 px-2.5 py-1 text-xs font-medium text-violet-700 dark:text-violet-300"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={() => toggleSymptom(s)}
                      aria-label={`Remove ${s}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="sym-age" className="mb-1.5 block text-xs font-semibold">
                Age
              </label>
              <input
                id="sym-age"
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="sym-duration" className="mb-1.5 block text-xs font-semibold">
                Duration
              </label>
              <select
                id="sym-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="input-field"
              >
                <option value="Under 24 hours">Under 24h</option>
                <option value="2-3 days">2–3 days</option>
                <option value="4-7 days">4–7 days</option>
                <option value="Over 1 week">Over 1 week</option>
              </select>
            </div>
            <div>
              <label htmlFor="sym-severity" className="mb-1.5 block text-xs font-semibold">
                Intensity
              </label>
              <select
                id="sym-severity"
                value={severity}
                onChange={(e) => setSeverity(e.target.value as 'mild' | 'moderate' | 'severe')}
                className="input-field"
              >
                <option value="mild">Mild</option>
                <option value="moderate">Moderate</option>
                <option value="severe">Severe</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="sym-notes" className="mb-1.5 block text-xs font-semibold">
              Additional Context (Optional)
            </label>
            <textarea
              id="sym-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any recent travel, hydration changes, or mild temperature..."
              className="input-field"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-500">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{t.common.loading}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Get Educational Guidance</span>
              </>
            )}
          </button>
        </form>

        {/* Results Panel */}
        <div className="lg:col-span-7">
          {!data && !loading && (
            <div className="glass-card flex h-full min-h-[360px] flex-col items-center justify-center p-8 text-center">
              <Stethoscope className="h-12 w-12 text-cyan-500/70" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Structured Symptom Guidance Ready
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Select symptoms on the left and click Get Educational Guidance to view possible
                general causes, warning signs, and questions to ask your doctor.
              </p>
            </div>
          )}

          {loading && (
            <div className="glass-card space-y-4 p-8">
              <div className="h-6 w-48 animate-pulse rounded-lg bg-slate-200 dark:bg-navy-800" />
              <div className="h-20 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-navy-800" />
              <div className="h-28 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-navy-800" />
            </div>
          )}

          {data && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card space-y-6 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                    data.result.urgencyLevel.includes('Prompt')
                      ? 'bg-rose-500/20 text-rose-600 dark:text-rose-300'
                      : data.result.urgencyLevel.includes('Schedule')
                        ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {data.result.urgencyLevel}
                </span>
                <SaveToDashboardButton
                  type="symptom-checker"
                  title={`Symptom Check: ${selected.slice(0, 3).join(', ')}`}
                  summary={data.result.summary.slice(0, 180)}
                  riskLabel={data.result.urgencyLevel}
                  status={
                    data.result.urgencyLevel.includes('Prompt')
                      ? 'elevated'
                      : data.result.urgencyLevel.includes('Schedule')
                        ? 'moderate'
                        : 'low'
                  }
                  mode={data.mode}
                  details={{ symptoms: selected, duration, severity }}
                />
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {data.result.summary}
              </p>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  Possible Educational Causes (Not a Diagnosis)
                </h3>
                <div className="mt-3 space-y-3">
                  {data.result.possibleCauses.map((c) => (
                    <div
                      key={c.name}
                      className="rounded-xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {c.name}
                        </span>
                        <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-600 dark:text-cyan-300">
                          {c.likelihood}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {c.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Recommended Next Steps
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {data.result.nextSteps.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
                    <AlertCircle className="h-4 w-4" />
                    Seek Immediate Care If You Notice
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {data.result.redFlags.map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </FeatureShell>
  );
}
