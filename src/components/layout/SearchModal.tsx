'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, Sparkles, FileText, HeartPulse, Activity, BookOpen } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

interface SearchEntry {
  title: string;
  description: string;
  href: string;
  category: 'AI Feature' | 'Platform Page' | 'Health Topic';
  keywords: string;
}

const SEARCH_ENTRIES: SearchEntry[] = [
  {
    title: 'AI Symptom Checker',
    description: 'Analyze everyday symptoms for educational possible causes & safe next steps.',
    href: '/features/symptom-checker',
    category: 'AI Feature',
    keywords: 'fever headache cough fatigue nausea triage symptom checker',
  },
  {
    title: 'Blood Pressure & Health Checker',
    description: 'Check systolic/diastolic BP, body temperature, and heart rate guidance.',
    href: '/features/blood-pressure',
    category: 'AI Feature',
    keywords: 'bp hypertension systolic diastolic temperature fever pulse vitals',
  },
  {
    title: 'Diabetes Risk Assessment',
    description: 'Interactive lifestyle questionnaire and BMI calculator for metabolic wellness.',
    href: '/features/diabetes-risk',
    category: 'AI Feature',
    keywords: 'sugar glucose hba1c insulin bmi diabetes risk',
  },
  {
    title: 'Heart Health Assessment',
    description: 'Educational cardiovascular wellness index and modifiable factor breakdown.',
    href: '/features/heart-health',
    category: 'AI Feature',
    keywords: 'cardiac cholesterol smoking stress exercise heart health',
  },
  {
    title: 'Medical Report Analyzer',
    description: 'Upload PDF or image lab reports to decode medical terms in plain language.',
    href: '/features/report-analyzer',
    category: 'AI Feature',
    keywords: 'pdf upload ocr lab report hemoglobin ldl hdl tsh creatinine',
  },
  {
    title: 'BMI, BMR & Hydration Calculator',
    description: 'Basic Tool: Compute BMI, ideal weight range, daily calories, and water target.',
    href: '/features/bmi-wellness',
    category: 'AI Feature',
    keywords: 'bmi bmr calories hydration weight height basic calculator',
  },
  {
    title: 'AI Health Education Copilot',
    description: 'Advanced AI: Interactive bilingual Q&A assistant and doctor-prep helper.',
    href: '/features/ai-assistant',
    category: 'AI Feature',
    keywords: 'chat copilot assistant ask question doctor prep ai',
  },
  {
    title: 'Drug & Supplement Interaction Checker',
    description: 'Advanced AI: Check awareness notes across medications, OTC drugs, and vitamins.',
    href: '/features/interaction-checker',
    category: 'AI Feature',
    keywords: 'drug medicine interaction aspirin ibuprofen iron calcium pharmacy',
  },
  {
    title: 'Future Disease Story Mode',
    description: 'Visual 10-year lifestyle timeline showing how daily habits shape wellness.',
    href: '/features/future-story',
    category: 'AI Feature',
    keywords: 'future timeline story habits sleep diet exercise longevity',
  },
  {
    title: 'Personal Health Dashboard',
    description: 'View illustrative health score, vitals charts, assessment history, and timeline.',
    href: '/dashboard',
    category: 'Platform Page',
    keywords: 'dashboard charts score profile history recommendations',
  },
  {
    title: 'Frequently Asked Questions (FAQ)',
    description: 'Answers about AI safety, demo mode, data privacy, and medical disclaimers.',
    href: '/faq',
    category: 'Health Topic',
    keywords: 'faq privacy hipaa accuracy demo mode api key',
  },
  {
    title: 'About Artificial Intelligence in Healthcare',
    description: 'Our mission, clinical transparency principles, and technology architecture.',
    href: '/about',
    category: 'Platform Page',
    keywords: 'about mission team technology architecture',
  },
  {
    title: 'Contact Support',
    description: 'Reach our healthcare technology team for feedback or partnerships.',
    href: '/contact',
    category: 'Platform Page',
    keywords: 'contact email support help',
  },
  {
    title: 'Privacy Policy & Terms',
    description: 'How we protect patient privacy and handle uploaded reports in memory.',
    href: '/privacy',
    category: 'Platform Page',
    keywords: 'privacy policy terms legal pii redaction',
  },
];

export function SearchModal() {
  const { searchOpen, setSearchOpen, t } = useApp();
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (searchOpen && !dlg.open) {
      dlg.showModal();
      setTimeout(() => inputRef.current?.focus(), 40);
    } else if (!searchOpen && dlg.open) {
      dlg.close();
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_ENTRIES.slice(0, 7);
    return SEARCH_ENTRIES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [query]);

  const navigate = (href: string) => {
    setSearchOpen(false);
    setQuery('');
    router.push(href);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setSearchOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setSearchOpen(false);
      }}
      aria-label="Global Platform Search"
      className="w-[92vw] max-w-2xl rounded-2xl border border-slate-200 bg-white/95 p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm dark:border-cyan-400/20 dark:bg-navy-900/95 dark:text-slate-100"
    >
      <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
        <Search className="h-5 w-5 text-cyan-500" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.nav.searchPlaceholder}
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />
        <button
          type="button"
          onClick={() => setSearchOpen(false)}
          aria-label="Close search"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-3">
        {results.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No matching AI tools or pages found for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul className="space-y-1">
            {results.map((item) => (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => navigate(item.href)}
                  className="group flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left transition-colors hover:bg-cyan-500/10"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-lg bg-cyan-500/15 p-2 text-cyan-600 dark:text-cyan-300">
                      {item.category === 'AI Feature' ? (
                        <Sparkles className="h-4 w-4" />
                      ) : item.category === 'Health Topic' ? (
                        <BookOpen className="h-4 w-4" />
                      ) : item.href.includes('dashboard') ? (
                        <Activity className="h-4 w-4" />
                      ) : item.href.includes('heart') ? (
                        <HeartPulse className="h-4 w-4" />
                      ) : (
                        <FileText className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">{item.title}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-navy-800 dark:text-slate-300">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-cyan-400" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800">
        <span>Tip: Press Esc to close</span>
        <span>Cmd/Ctrl + K</span>
      </div>
    </dialog>
  );
}
