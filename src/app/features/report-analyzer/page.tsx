'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FileSearch, FileUp, Loader2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { FeatureShell } from '@/components/shared/FeatureShell';
import { SaveToDashboardButton } from '@/components/shared/SaveToDashboardButton';

interface LabMarker {
  name: string;
  value: string;
  referenceRange: string;
  status: 'Within Range' | 'Borderline / Watch' | 'Out of Range';
  plainMeaning: string;
}

interface ReportResponse {
  mode: 'live-ai' | 'demo';
  result: {
    fileName: string;
    fileType: string;
    piiRedactedCount: number;
    extractedPreview: string;
    markers: LabMarker[];
    overallSummary: string;
    questionsForClinician: string[];
    privacyNote: string;
  };
}

export default function ReportAnalyzerPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<ReportResponse | null>(null);

  const submitReport = async (useSample = false) => {
    if (!useSample && !selectedFile) {
      setError('Please select a PDF, PNG, JPG, or TXT medical report first.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const form = new FormData();
      if (useSample) {
        form.append('useSample', 'true');
      } else if (selectedFile) {
        form.append('file', selectedFile);
      }
      const res = await fetch('/api/ai/report-analyzer', {
        method: 'POST',
        body: form,
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || 'Could not process report.');
      else setData(json);
    } catch {
      setError('Network error analyzing medical report.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureShell
      badge="Module 05 · Privacy-First Report Decoder"
      title="Medical Report Analyzer"
      subtitle="Upload a PDF or image lab report to extract readable medical values and translate clinical terms into plain language."
      mode={data?.mode}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="glass-card space-y-5 p-6 lg:col-span-5">
          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const dropped = e.dataTransfer.files?.[0];
              if (dropped) {
                setSelectedFile(dropped);
                setError('');
              }
            }}
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cyan-500/35 bg-cyan-500/5 px-6 py-10 text-center transition-colors hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            <FileUp className="h-10 w-10 text-cyan-500" />
            <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              {selectedFile ? selectedFile.name : 'Click or drag & drop your lab report'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Supports PDF, PNG, JPG, WEBP, or TXT (max 10 MB)
            </p>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.txt"
              onChange={(e) => {
                setSelectedFile(e.target.files?.[0] || null);
                setError('');
              }}
              className="hidden"
              aria-label="Upload medical report file"
            />
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300">
            <Lock className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Patient Privacy Shield: Files are parsed in server memory only, never saved to disk,
              and common identifiers are masked automatically.
            </span>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-500">
              {error}
            </p>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={loading}
              onClick={() => submitReport(false)}
              className="btn-primary w-full"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileSearch className="h-4 w-4" />}
              <span>{loading ? 'Extracting & Explaining...' : 'Analyze Uploaded Report'}</span>
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => submitReport(true)}
              className="btn-secondary w-full text-xs"
            >
              <Sparkles className="h-4 w-4 text-violet-500" />
              <span>Try With Sample Lab Report (Demo)</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          {!data ? (
            <div className="glass-card flex h-full min-h-[360px] flex-col items-center justify-center p-8 text-center">
              <FileSearch className="h-12 w-12 text-cyan-500/70" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Plain-Language Lab Decoder
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Upload a PDF or image report—or test with our Sample Lab Report—to inspect
                extracted values, typical reference bands, and doctor questions.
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
                  <span className="text-xs font-semibold text-cyan-500">{data.result.fileType}</span>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {data.result.fileName}
                  </h2>
                </div>
                <SaveToDashboardButton
                  type="report-analyzer"
                  title={`Lab Report: ${data.result.fileName}`}
                  summary={data.result.overallSummary.slice(0, 220)}
                  riskLabel={`${data.result.markers.length} Markers Decoded`}
                  status="info"
                  mode={data.mode}
                  details={{ markersCount: data.result.markers.length }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{data.result.privacyNote}</span>
                {data.result.piiRedactedCount > 0 && (
                  <span className="ml-auto rounded-full bg-emerald-500/20 px-2 py-0.5 font-semibold">
                    {data.result.piiRedactedCount} identifier(s) masked
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {data.result.overallSummary}
              </p>

              <div className="space-y-3">
                {data.result.markers.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-navy-900/60"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white">{m.name}</span>
                        <span className="ml-2 text-xs text-slate-500">Ref: {m.referenceRange}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-cyan-600 dark:text-cyan-300">
                          {m.value}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            m.status === 'Within Range'
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                              : m.status === 'Borderline / Watch'
                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                          }`}
                        >
                          {m.status}
                        </span>
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {m.plainMeaning}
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
