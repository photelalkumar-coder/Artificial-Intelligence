'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, CheckCircle2, Loader2, Thermometer } from 'lucide-react';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';

interface BPResponse {
  mode: 'live-ai' | 'demo';
  disclaimer: string;
  result: {
    bpCategory: string;
    bpSeverity: 'low' | 'moderate' | 'elevated';
    tempC: number;
    tempF: number;
    tempStatus: string;
    explanation: string;
    guidance: string[];
    urgentWarning?: string;
  };
}

export default function BloodPressurePage() {
  const [age, setAge] = useState('34');
  const [systolic, setSystolic] = useState('122');
  const [diastolic, setDiastolic] = useState('78');
  const [temperature, setTemperature] = useState('98.6');
  const [tempUnit, setTempUnit] = useState<'F' | 'C'>('F');
  const [heartRate, setHeartRate] = useState('72');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<BPResponse | null>(null);

  const toggleSymptom = (s: string) =>
    setSymptoms((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/blood-pressure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age: Number(age),
          systolic: Number(systolic),
          diastolic: Number(diastolic),
          temperature: Number(temperature),
          tempUnit,
          heartRate: Number(heartRate),
          symptoms,
        }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || 'Invalid readings.');
      else setData(json);
    } catch {
      setError('Network error evaluating vitals.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Module 02 · Vitals Insight"
      title="Blood Pressure & Health Checker"
      subtitle="Enter your age, systolic/diastolic blood pressure, body temperature, and associated symptoms for a clear educational breakdown."
      mode={data?.mode}
      customNotice={data?.disclaimer}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={onSubmit} className="glass-card space-y-4 p-6 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="bp-age" className="mb-1.5 block text-xs font-semibold">
                Age (years)
              </label>
              <input
                id="bp-age"
                type="number"
                required
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="bp-hr" className="mb-1.5 block text-xs font-semibold">
                Heart Rate (bpm)
              </label>
              <input
                id="bp-hr"
                type="number"
                min={35}
                max={220}
                value={heartRate}
                onChange={(e) => setHeartRate(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="bp-sys" className="mb-1.5 block text-xs font-semibold">
                Systolic BP (Top mmHg)
              </label>
              <input
                id="bp-sys"
                type="number"
                required
                min={60}
                max={260}
                value={systolic}
                onChange={(e) => setSystolic(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="bp-dia" className="mb-1.5 block text-xs font-semibold">
                Diastolic BP (Bottom mmHg)
              </label>
              <input
                id="bp-dia"
                type="number"
                required
                min={40}
                max={160}
                value={diastolic}
                onChange={(e) => setDiastolic(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="bp-temp" className="text-xs font-semibold">
                Body Temperature
              </label>
              <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    if (tempUnit === 'C') {
                      setTempUnit('F');
                      setTemperature(((Number(temperature) * 9) / 5 + 32).toFixed(1));
                    }
                  }}
                  className={`px-2 py-0.5 font-semibold ${
                    tempUnit === 'F' ? 'bg-cyan-500 text-white' : 'text-slate-500'
                  }`}
                >
                  °F
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (tempUnit === 'F') {
                      setTempUnit('C');
                      setTemperature((((Number(temperature) - 32) * 5) / 9).toFixed(1));
                    }
                  }}
                  className={`px-2 py-0.5 font-semibold ${
                    tempUnit === 'C' ? 'bg-cyan-500 text-white' : 'text-slate-500'
                  }`}
                >
                  °C
                </button>
              </div>
            </div>
            <input
              id="bp-temp"
              type="number"
              step="0.1"
              required
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold">Related Symptoms (Optional)</span>
            <div className="flex flex-wrap gap-2">
              {['Dizziness', 'Headache', 'Chills', 'Blurred Vision', 'Chest Discomfort'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSymptom(s)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    symptoms.includes(s)
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                      : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-500">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Activity className="h-4 w-4" />}
            <span>{loading ? 'Evaluating Readings...' : 'Analyze Vitals Reading'}</span>
          </button>
        </form>

        <div className="lg:col-span-7">
          {!data ? (
            <div className="glass-card flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
              <Thermometer className="h-12 w-12 text-cyan-500/70" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Instant Vitals Breakdown
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Submit your readings to view educational blood pressure classification, Celsius &amp;
                Fahrenheit conversion, and sensible next steps.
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
                    Educational Reference Stage
                  </span>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {data.result.bpCategory}
                  </h2>
                </div>
                <SaveToDashboardButton
                  type="blood-pressure"
                  title={`BP Check ${systolic}/${diastolic} mmHg`}
                  summary={data.result.explanation}
                  riskLabel={data.result.bpCategory}
                  status={data.result.bpSeverity}
                  mode={data.mode}
                  details={{ age, systolic, diastolic, tempF: data.result.tempF, heartRate }}
                />
              </div>

              {data.result.urgentWarning && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/15 p-4 text-xs font-medium text-rose-700 dark:text-rose-200">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
                  <span>{data.result.urgentWarning}</span>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
                  <p className="text-xs text-slate-500">Blood Pressure</p>
                  <p className="mt-1 font-display text-3xl font-extrabold gradient-text">
                    {systolic}/{diastolic} <span className="text-sm font-normal">mmHg</span>
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60">
                  <p className="text-xs text-slate-500">Temperature Status</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                    {data.result.tempF}°F{' '}
                    <span className="text-sm font-normal text-slate-400">({data.result.tempC}°C)</span>
                  </p>
                  <p className="mt-1 text-xs font-medium text-cyan-600 dark:text-cyan-300">
                    {data.result.tempStatus}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {data.result.explanation}
              </p>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Health Guidance &amp; Measurement Best Practices
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {data.result.guidance.map((g) => (
                    <li key={g}>• {g}</li>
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
