'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { HEALTH_TOOLS } from '@/lib/toolsCatalog';
import { AppInstallButton } from '@/components/pwa/AppShellControls';

const basicLinks = HEALTH_TOOLS.filter((item) => item.tier === 'basic');
const advancedLinks = HEALTH_TOOLS.filter((item) => item.tier === 'advanced');

export function Navbar() {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    t,
    user,
    signOut,
    setSearchOpen,
    systemStatus,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-2xl dark:border-cyan-400/15 dark:bg-navy-950/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-600 text-white shadow-lg shadow-cyan-500/30 ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
            <Activity className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-navy-950" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
              {t.brandShort}
            </span>
            <span className="hidden items-center gap-1.5 text-[10px] font-medium tracking-wide text-slate-500 dark:text-cyan-300/80 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {systemStatus.aiConfigured ? t.common.liveBadge : 'Clinical Education Platform'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive('/')
                ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {t.nav.home}
          </Link>

          {/* Features Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setFeaturesOpen(true)}
            onMouseLeave={() => setFeaturesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setFeaturesOpen((v) => !v)}
              aria-expanded={featuresOpen}
              className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/features')
                  ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t.nav.features}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            <AnimatePresence>
              {featuresOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full w-[440px] pt-2"
                >
                  <div className="glass-card p-3">
                    <Link
                      href="/features"
                      onClick={() => setFeaturesOpen(false)}
                      className="mb-2 flex items-center justify-between rounded-xl bg-gradient-to-r from-cyan-500/15 to-violet-500/15 px-3 py-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300"
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles className="h-3.5 w-3.5" />
                        Explore All 9 Basic &amp; Advanced Tools
                      </span>
                      <span>→</span>
                    </Link>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Basic Care Tools
                        </p>
                        {basicLinks.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setFeaturesOpen(false)}
                            className="block rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-700/70"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                      <div>
                        <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                          Advanced AI Suite
                        </p>
                        {advancedLinks.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setFeaturesOpen(false)}
                            className="block rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-700/70"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/dashboard"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive('/dashboard')
                ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {t.nav.dashboard}
          </Link>
          <Link
            href="/about"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive('/about')
                ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {t.nav.about}
          </Link>
          <Link
            href="/faq"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive('/faq')
                ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {t.nav.faq}
          </Link>
          <Link
            href="/contact"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive('/contact')
                ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {t.nav.contact}
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <AppInstallButton />
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search platform"
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs text-slate-600 transition-colors hover:border-cyan-400/50 dark:border-slate-700/80 dark:bg-navy-900 dark:text-slate-300"
          >
            <Search className="h-4 w-4 text-cyan-500" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 dark:bg-navy-800 xl:inline">
              ⌘K
            </kbd>
          </button>

          {/* Language Switch EN / HI */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            aria-label="Switch language between English and Hindi"
            className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-400/50 dark:border-slate-700/80 dark:bg-navy-900 dark:text-slate-200"
          >
            <Globe className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" />
            <span>{language === 'en' ? 'EN' : 'हिन्दी'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-xl border border-slate-200 bg-slate-100/80 p-2 text-slate-700 transition-colors hover:border-cyan-400/50 dark:border-slate-700/80 dark:bg-navy-900 dark:text-cyan-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Auth Controls */}
          <div className="hidden items-center gap-2 sm:flex">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300"
                >
                  <User className="h-3.5 w-3.5" />
                  <span className="max-w-[100px] truncate">{user.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => signOut()}
                  aria-label="Sign out"
                  className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  {t.nav.login}
                </Link>
                <Link href="/register" className="btn-primary !px-3.5 !py-2 !text-xs">
                  {t.nav.register}
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile navigation"
            className="rounded-xl border border-slate-200 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 dark:border-slate-800 dark:bg-navy-950 lg:hidden"
          >
            <div className="space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                {t.nav.home}
              </Link>
              <Link
                href="/features"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-semibold text-cyan-600 dark:text-cyan-400"
              >
                {t.nav.features}
              </Link>
              <div className="ml-3 space-y-1 border-l border-slate-200 pl-3 dark:border-slate-800">
                {[...basicLinks, ...advancedLinks].map((f) => (
                  <Link
                    key={f.href}
                    href={f.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2.5 py-1.5 text-xs text-slate-600 hover:text-cyan-500 dark:text-slate-300"
                  >
                    {f.title}
                  </Link>
                ))}
              </div>
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                {t.nav.dashboard}
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                {t.nav.about}
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                {t.nav.faq}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                {t.nav.contact}
              </Link>
            </div>

            <div className="mt-4 flex gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                  className="btn-secondary w-full"
                >
                  {t.nav.logout} ({user.name})
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary flex-1"
                  >
                    {t.nav.login}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary flex-1"
                  >
                    {t.nav.register}
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
