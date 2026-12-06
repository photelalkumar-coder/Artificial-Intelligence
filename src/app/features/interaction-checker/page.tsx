'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Loader2, Pill, Plus, Sparkles, X } from 'lucide-react';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';

interface Finding {
  pair: string;
  level: string;
  summary: string;
  guidance: string;
}

interface InteractionResponse {
  mode: 'live-ai' | 'demo';
  result: {
    findings: Finding[];
    overallNote: string;
  };
}

const PRESET_COMBOS = [
  { label: 'Aspirin + Ibuprofen', items: ['Aspirin', 'Ibuprofen'] },
  { label: 'Iron + Calcium + Vitamin D', items: ['Iron Supplement', 'Calcium', 'Vitamin D'] },
  { label: 'Atorvastatin + Grapefruit', items: ['Atorvastatin', 'Grapefruit'] },
];

export default function InteractionCheckerPage() {
  const [items, setItems] = useState<string[]>(['Aspirin', 'Ibuprofen']);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<InteractionResponse | null>(null);

  const addItem = () => {
    const val = input.trim();
    if (val && !items.includes(val) && items.length < 6) {
      setItems((prev) => [...prev, val]);
      setInput('');
    }
  };

  const runCheck = async (customList?: string[]) => {
    const list = customList || items;
    if (list.length < 2) {
      setError('Add at least 2 medications or supplements to compare.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: list }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || 'Could not evaluate interactions.');
      else setData(json);
    } catch {
      setError('Network error checking interactions.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Advanced AI Tool · Pharmacology Awareness"
      title="Medication & Supplement Interaction Checker"
      subtitle="Check common everyday awareness notes between medications, OTC pain relievers, vitamins, and foods — always confirm with a pharmacist before changing doses."
      mode={data?.mode}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="glass-card space-y-5 p-6 lg:col-span-5">
          <div>
            <label htmlFor="int-add" className="mb-1.5 block text-xs font-semibold">
              Add Medication, Vitamin, or Supplement (2 to 6 items)
            </label>
            <div className="flex gap-2">
              <input
                id="int-add"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addItem();
                  }
                }}
                placeholder="e.g., Metformin, Iron, Calcium..."
                className="input-field"
              />
              <button type="button" onClick={addItem} className="btn-secondary shrink-0 !px-3.5">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300"
              >
                {item}
                <button
                  type="button"
                  onClick={() => setItems((prev) => prev.filter((x) => x !== item))}
                  aria-label={`Remove ${item}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Try Common Example Pairs
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESET_COMBOS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setItems(p.items);
                    runCheck(p.items);
                  }}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-cyan-400/50 dark:border-slate-700 dark:text-slate-300"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-500">
              {error}
            </p>
          )}

          <button type="button" onClick={() => runCheck()} disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>{loading ? 'Checking Awareness Notes...' : 'Check Educational Interactions'}</span>
          </button>
        </div>

        <div className="lg:col-span-7">
          {!data ? (
            <div className="glass-card flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
              <Pill className="h-12 w-12 text-cyan-500/70" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Safe Medication Awareness
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Add two or more medications, OTC drugs, or supplements to review educational
                interaction timing notes and pharmacist questions.
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card space-y-5 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Pairwise Interaction Review ({data.result.findings.length})
                </h2>
                <SaveToDashboardButton
                  type="interaction-checker"
                  title={`Interaction Review: ${items.join(' + ')}`}
                  summary={data.result.findings[0]?.summary || data.result.overallNote}
                  riskLabel={data.result.findings[0]?.level || 'Reviewed'}
                  status={
                    data.result.findings.some((f) => f.level.includes('Major'))
                      ? 'elevated'
                      : data.result.findings.some((f) => f.level.includes('Moderate'))
                        ? 'moderate'
                        : 'info'
                  }
                  mode={data.mode}
                  details={{ items }}
                />
              </div>

              <div className="space-y-3">
                {data.result.findings.map((f) => (
                  <div
                    key={f.pair}
                    className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/70"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {f.pair}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                          f.level.includes('Major')
                            ? 'bg-rose-500/15 text-rose-500'
                            : f.level.includes('Moderate')
                              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                              : f.level.includes('Minor')
                                ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                                : 'bg-slate-200/80 text-slate-600 dark:bg-navy-800 dark:text-slate-300'
                        }`}
                      >
                        {f.level}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {f.summary}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      <span>{f.guidance}</span>
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">{data.result.overallNote}</p>
            </motion.div>
          )}
        </div>
      </div>
    </FeatureShell>
  );
}
