'use client';

import React from 'react';
import Link from 'next/link';
import { Activity, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white/70 pb-16 backdrop-blur-lg dark:border-cyan-400/10 dark:bg-navy-950/90 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white">
                <Activity className="h-5 w-5" />
              </div>
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                {t.brandName}
              </span>
            </Link>
            <p className="text-xs font-semibold tracking-wide text-cyan-600 dark:text-cyan-400">
              {t.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footer.medicalNotice}
            </p>
          </div>

          {/* AI Features */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t.nav.features}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/features/symptom-checker" className="hover:text-cyan-500">
                  AI Symptom Checker
                </Link>
              </li>
              <li>
                <Link href="/features/blood-pressure" className="hover:text-cyan-500">
                  Blood Pressure & Health
                </Link>
              </li>
              <li>
                <Link href="/features/diabetes-risk" className="hover:text-cyan-500">
                  Diabetes Risk Assessment
                </Link>
              </li>
              <li>
                <Link href="/features/heart-health" className="hover:text-cyan-500">
                  Heart Health Assessment
                </Link>
              </li>
              <li>
                <Link href="/features/report-analyzer" className="hover:text-cyan-500">
                  Medical Report Analyzer
                </Link>
              </li>
              <li>
                <Link href="/features/future-story" className="hover:text-cyan-500">
                  Future Disease Story Mode
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Platform</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/dashboard" className="hover:text-cyan-500">
                  {t.nav.dashboard}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-500">
                  {t.footer.links.about}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-cyan-500">
                  {t.footer.links.faq}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-cyan-500">
                  {t.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-500">
                  {t.footer.links.terms}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t.footer.links.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-500" />
                <span>care@aihealthcare.example</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-500" />
                <span>+91 (800) 555-0194 (Demo Support)</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-500" />
                <span>Bengaluru & San Francisco</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Server-only AI keys · PII Redaction</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 dark:border-slate-800 sm:flex-row">
          <p>{t.footer.rights}</p>
          <p className="text-center sm:text-right">
            Not a substitute for licensed clinical care or emergency services.
          </p>
        </div>
      </div>
    </footer>
  );
}
