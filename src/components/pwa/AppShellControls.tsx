'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function AppInstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [iosGuideOpen, setIosGuideOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // ignore SW registration failure in restricted environments
      });
    }

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIos(/iphone|ipad|ipod/.test(ua));

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setIsInstalled(true));
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (iosGuideOpen && !dlg.open) dlg.showModal();
    else if (!iosGuideOpen && dlg.open) dlg.close();
  }, [iosGuideOpen]);

  if (isInstalled) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsInstalled(true);
      }
      return;
    }
    setIosGuideOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstall}
        aria-label="Install AI Healthcare App"
        className="hidden items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-semibold text-cyan-700 transition-colors hover:bg-cyan-500/20 dark:text-cyan-300 md:inline-flex"
      >
        <Download className="h-3.5 w-3.5" />
        <span>Install App</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setIosGuideOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setIosGuideOpen(false);
        }}
        aria-label="Install App Instructions"
        className="w-[90vw] max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm dark:border-cyan-400/20 dark:bg-navy-900 dark:text-slate-100"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold">Install AI Healthcare App</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Run fullscreen like a native mobile &amp; desktop app
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIosGuideOpen(false)}
            aria-label="Close install instructions"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {isIos ? (
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3.5">
              <p className="font-semibold text-cyan-700 dark:text-cyan-300">iPhone / iPad Safari:</p>
              <p className="mt-1 flex items-center gap-1.5">
                Tap <Share className="inline h-3.5 w-3.5" /> <strong>Share</strong> → choose{' '}
                <strong>&ldquo;Add to Home Screen&rdquo;</strong> → tap <strong>Add</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-950/70">
                <p className="font-semibold">Chrome / Edge / Android:</p>
                <p className="mt-0.5">
                  Open browser menu (⋮) → click <strong>&ldquo;Install Artificial Intelligence in Healthcare&rdquo;</strong> or <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-950/70">
                <p className="font-semibold">Mac Safari (macOS Sonoma+):</p>
                <p className="mt-0.5">
                  Click <strong>File → Add to Dock…</strong> to launch it as a standalone Mac app!
                </p>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
