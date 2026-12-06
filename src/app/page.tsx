'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Bot,
  Brain,
  CheckCircle2,
  ChevronDown,
  Droplets,
  FileSearch,
  Globe2,
  HeartPulse,
  Lock,
  Pill,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { HeroDashboardIllustration } from '@/components/home/HeroDashboardIllustration';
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

export default function HomePage() {
  const router = useRouter();
  const { language, t } = useApp();
  const [heroQuery, setHeroQuery] = useState('');
  const [activeTier, setActiveTier] = useState<'all' | ToolTier>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleTools = HEALTH_TOOLS.filter(
    (item) => activeTier === 'all' || item.tier === activeTier
  );

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.toLowerCase();
    if (q.includes('bp') || q.includes('pressure') || q.includes('temp')) {
      router.push('/features/blood-pressure');
    } else if (q.includes('report') || q.includes('lab') || q.includes('pdf')) {
      router.push('/features/report-analyzer');
    } else if (q.includes('sugar') || q.includes('diabetes') || q.includes('hba1c')) {
      router.push('/features/diabetes-risk');
    } else if (q.includes('heart') || q.includes('cardio')) {
      router.push('/features/heart-health');
    } else if (q.includes('bmi') || q.includes('weight') || q.includes('calorie')) {
      router.push('/features/bmi-wellness');
    } else if (q.includes('drug') || q.includes('medicine') || q.includes('pill')) {
      router.push('/features/interaction-checker');
    } else if (q.includes('ask') || q.includes('chat') || q.includes('doctor')) {
      router.push('/features/ai-assistant');
    } else {
      router.push('/features/symptom-checker');
    }
  };

  const howItWorks = [
    {
      step: '01',
      title: 'Choose Basic or Advanced Tool',
      desc: 'Start with quick BP, BMI, or symptom checks — or launch deep lab OCR & risk modules.',
    },
    {
      step: '02',
      title: 'Privacy-First Server Processing',
      desc: 'Inputs stay protected behind server-only routes with automatic PII masking on reports.',
    },
    {
      step: '03',
      title: 'Clear, Actionable Explanations',
      desc: 'Get structured educational insights, visual charts, and thoughtful doctor questions.',
    },
    {
      step: '04',
      title: 'Save & Track in Dashboard',
      desc: 'Monitor vitals history, illustrative wellness trends, and recommendations in one place.',
    },
  ];

  const whyChooseUs = [
    {
      icon: ShieldCheck,
      title: 'Strict Non-Diagnostic Guardrails',
      desc: 'Built to clarify health information and prepare for physician visits—never replaces clinical care.',
    },
    {
      icon: Lock,
      title: 'Server-Only AI & Zero File Storage',
      desc: 'AI credentials never reach browser JavaScript, and uploaded medical reports are discarded after memory parsing.',
    },
    {
      icon: Globe2,
      title: 'Bilingual English & हिन्दी Support',
      desc: 'Switch languages seamlessly across navigation, tools, and AI guidance anytime.',
    },
    {
      icon: Brain,
      title: 'Live AI + Transparent Demo Mode',
      desc: 'Supports Gemini or OpenAI keys on the backend, and runs clearly labelled educational Demo Mode out of the box.',
    },
  ];

  const testimonials = [
    {
      name: 'Priya Nair (Sample Demo Persona)',
      role: 'Product Designer · Bengaluru',
      quote:
        '“The Medical Report Analyzer translated my parent’s lipid and thyroid panel into clear questions we brought straight to our family doctor.”',
    },
    {
      name: 'Dr. Rohan Mehta (Sample Reviewer)',
      role: 'Internal Medicine Educator (Demo)',
      quote:
        '“I appreciate how clearly every tool states its educational boundaries while encouraging patients to track blood pressure trends.”',
    },
    {
      name: 'Ananya Verma (Sample Demo Persona)',
      role: 'Wellness Enthusiast · Pune',
      quote:
        '“Going from a quick BMI check to the 10-year Story Mode and AI Copilot makes the whole platform feel genuinely useful.”',
    },
  ];

  const homeFaqs = [
    {
      q: 'What is the difference between Basic and Advanced AI tools?',
      a: 'Basic tools handle everyday essentials like Symptom Checks, Blood Pressure/Temp readings, and BMI/Hydration calculations. Advanced AI tools provide PDF/Image Lab Report OCR, conversational Copilot Q&A, Diabetes & Heart risk analytics, Drug Interaction awareness, and 10-Year Lifestyle Story simulations.',
    },
    {
      q: 'Does this replace a doctor or give a medical diagnosis?',
      a: 'Never. All modules provide structured educational guidance and doctor-prep support only. Always consult a licensed physician for clinical diagnosis or urgent care.',
    },
    {
      q: 'Are uploaded lab reports kept private?',
      a: 'Yes. Files are inspected in server memory only, discarded immediately, and common personal identifiers are masked in previews.',
    },
  ];

  return (
    <div>
      {/* 1. Flagship Hero Section */}
      <section className="relative overflow-hidden pb-14 pt-8 sm:pt-14 lg:pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-700 shadow-sm dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
              <span>{t.tagline}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white sm:text-5xl lg:text-[3.45rem] lg:leading-[1.06]">
              {t.hero.title.includes('Artificial Intelligence') ? (
                <>
                  Revolutionizing Healthcare with{' '}
                  <span className="gradient-text">Artificial Intelligence</span>
                </>
              ) : (
                <span className="gradient-text">{t.hero.title}</span>
              )}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Quick Interactive Launch Bar */}
            <form
              onSubmit={handleQuickSearch}
              className="mt-6 flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/85 p-1.5 shadow-lg dark:border-cyan-400/20 dark:bg-navy-900/85"
            >
              <Search className="ml-2.5 h-4 w-4 shrink-0 text-cyan-500" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Try: Check fever, 130/85 BP, decode lab PDF, BMI..."
                aria-label="Quick health check launcher"
                className="w-full bg-transparent px-2 py-2 text-xs text-slate-900 outline-none placeholder:text-slate-400 dark:text-white sm:text-sm"
              />
              <button type="submit" className="btn-primary shrink-0 !rounded-xl !px-4 !py-2 !text-xs">
                Start Check
              </button>
            </form>

            {/* Quick Chip Shortcuts */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-semibold text-slate-400">Quick launch:</span>
              {[
                { label: 'Symptoms', href: '/features/symptom-checker' },
                { label: 'Blood Pressure', href: '/features/blood-pressure' },
                { label: 'BMI & Calories', href: '/features/bmi-wellness' },
                { label: 'Lab PDF OCR', href: '/features/report-analyzer' },
                { label: 'AI Copilot', href: '/features/ai-assistant' },
              ].map((chip) => (
                <Link
                  key={chip.href}
                  href={chip.href}
                  className="rounded-lg border border-slate-200/80 bg-white/60 px-2.5 py-1 font-medium text-slate-700 transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-800 dark:bg-navy-900/70 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  {chip.label}
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link href="/features" className="btn-primary">
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dashboard" className="btn-secondary">
                <Activity className="h-4 w-4 text-cyan-500" />
                <span>Open Health Dashboard</span>
              </Link>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>{t.hero.disclaimer}</span>
            </p>
          </motion.div>

          <div className="lg:col-span-6">
            <HeroDashboardIllustration />
          </div>
        </div>
      </section>

      {/* 2. Platform Telemetry Metrics (Demo Data) */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                Platform Capability Snapshot
              </span>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-navy-800/80 dark:text-slate-300">
              {t.stats.badge}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {[
              { value: '9', label: 'Basic & Advanced AI Tools' },
              { value: '99.4%', label: 'Encrypted API Uptime (Demo)' },
              { value: '< 2s', label: 'Avg. Report Term Breakdown (Demo)' },
              { value: 'EN / HI', label: 'Bilingual Healthcare Access' },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 transition-colors hover:border-cyan-400/40 dark:border-slate-800/90 dark:bg-navy-900/70"
              >
                <p className="font-display text-3xl font-extrabold gradient-text sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Basic-to-Advanced Interactive Tools Suite */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Complete Basic-to-Advanced Care Suite
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              From Everyday Vitals to Advanced AI Intelligence
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
              Switch between Basic Care essentials and Advanced AI clinical-education modules.
            </p>
          </div>

          <div className="inline-flex self-start rounded-xl border border-slate-200 bg-white/80 p-1 text-xs font-semibold dark:border-slate-700/80 dark:bg-navy-900/90">
            {(
              [
                { id: 'all', label: 'All 9 Tools' },
                { id: 'basic', label: 'Basic Care (3)' },
                { id: 'advanced', label: 'Advanced AI (6)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTier(tab.id)}
                className={`rounded-lg px-3.5 py-2 transition-all ${
                  activeTier === tab.id
                    ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleTools.map((item, idx) => {
            const Icon = slugIcons[item.slug] || Sparkles;
            return (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className="glass-card group flex flex-col justify-between p-6 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-lg`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          item.tier === 'basic'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                        }`}
                      >
                        {item.tier === 'basic' ? 'Basic' : 'Advanced'}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-navy-800 dark:text-cyan-300">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'hi' ? item.titleHi : item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {language === 'hi' ? item.shortHi : item.short}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 transition-colors group-hover:text-cyan-500 dark:text-cyan-400"
                >
                  <span>{t.features.launch}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. Editorial Product Spotlights */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Spotlight A: Lab Decoder */}
          <div className="glass-card flex flex-col justify-between p-7 sm:p-8">
            <div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Privacy-First Medical OCR
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Turn Complex Lab Reports Into Clear English
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Upload blood tests or imaging summaries in PDF or image format. Common identifiers
                are masked automatically in memory while biomarkers are explained alongside normal
                reference intervals.
              </p>
              <div className="mt-5 space-y-2 rounded-2xl border border-slate-200/80 bg-white/60 p-4 text-xs dark:border-slate-800 dark:bg-navy-900/70">
                <div className="flex justify-between font-semibold">
                  <span>HbA1c (3-Month Avg)</span>
                  <span className="text-emerald-500">5.4% · Within Range</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>LDL Cholesterol</span>
                  <span className="text-amber-500">112 mg/dL · Borderline</span>
                </div>
              </div>
            </div>
            <Link href="/features/report-analyzer" className="btn-secondary mt-6 self-start">
              <FileSearch className="h-4 w-4 text-cyan-500" />
              <span>Try Report Analyzer</span>
            </Link>
          </div>

          {/* Spotlight B: AI Health Copilot */}
          <div className="glass-card flex flex-col justify-between p-7 sm:p-8">
            <div>
              <span className="rounded-full bg-violet-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Bilingual AI Copilot
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Walk Into Every Doctor Visit Prepared
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Ask questions in English or हिन्दी about blood pressure trends, medication timing,
                or lab results and get structured takeaways plus specific questions for your
                clinician.
              </p>
              <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200/80 bg-white/60 p-4 text-xs dark:border-slate-800 dark:bg-navy-900/70">
                <p className="font-semibold text-cyan-600 dark:text-cyan-300">
                  “Should I check fasting glucose and HbA1c together?”
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  Copilot explains both markers clearly and generates 2–3 checklist questions for
                  your upcoming physician consultation.
                </p>
              </div>
            </div>
            <Link href="/features/ai-assistant" className="btn-secondary mt-6 self-start">
              <Bot className="h-4 w-4 text-violet-500" />
              <span>Open AI Health Copilot</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-12">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Simple Clinical-Grade Workflow
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              How It Works
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step) => (
              <div
                key={step.step}
                className="relative rounded-2xl border border-slate-200/80 bg-white/70 p-5 dark:border-slate-800 dark:bg-navy-900/70"
              >
                <span className="font-display text-3xl font-extrabold text-cyan-500/40">
                  {step.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Built for Trust &amp; Clarity
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              Why Choose Artificial Intelligence in Healthcare
            </h2>
          </div>
          <Link href="/about" className="btn-secondary shrink-0">
            Learn About Our Safety Standards
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {whyChooseUs.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="glass-card flex gap-4 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Testimonials (Sample/Demo) & Homepage FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Community Perspectives
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Sample illustrative testimonials demonstrating typical patient &amp; educator workflows.
            </p>
          </div>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
            Sample / Demo Content
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="glass-card flex flex-col justify-between p-6">
              <p className="text-sm italic leading-relaxed text-slate-700 dark:text-slate-300">
                {item.quote}
              </p>
              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Homepage FAQ Preview */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Common Questions
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Safety, Privacy &amp; How Our Tools Work
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Clear answers about non-diagnostic guardrails, Demo vs Live AI mode, and report
              privacy.
            </p>
            <Link href="/faq" className="btn-secondary mt-5">
              View All FAQs
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {homeFaqs.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="glass-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-cyan-500 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="border-t border-slate-200/70 px-5 py-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Bottom Conversion Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 p-8 text-white shadow-2xl sm:p-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>Ready Out-of-the-Box · Basic &amp; Advanced Modules</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Ready for Smarter Everyday Health Decisions?
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Explore all 9 Basic &amp; Advanced AI tools or open your personal dashboard with
                one-click Demo Patient Sign-In.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/dashboard" className="btn-primary">
                Open Dashboard
              </Link>
              <Link
                href="/features/ai-assistant"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                Ask AI Copilot
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
