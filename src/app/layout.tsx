import type { Metadata, Viewport } from 'next';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import './globals.css';
import { AppProvider } from '@/components/providers/AppProvider';
import { Navbar } from '@/components/layout/Navbar';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Footer } from '@/components/layout/Footer';
import { SearchModal } from '@/components/layout/SearchModal';
import { PageTransitionLoader } from '@/components/shared/PageTransitionLoader';

export const viewport: Viewport = {
  themeColor: '#06B6D4',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Artificial Intelligence in Healthcare | Smarter Healthcare. Better Decisions.',
  description:
    'Premium AI healthcare education and decision-support app featuring symptom guidance, blood pressure checking, BMI calculator, diabetes & heart assessments, medical report decoding, AI Copilot, and wellness timelines.',
  applicationName: 'Artificial Intelligence in Healthcare',
  appleWebApp: {
    capable: true,
    title: 'AI Health',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <AppProvider>
          <PageTransitionLoader />
          <div className="relative flex min-h-screen flex-col">
            {/* Layered Medical Aurora Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
              <div className="absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-sky-500/15 to-violet-600/20 blur-[120px] dark:from-cyan-500/25 dark:via-sky-500/15 dark:to-violet-600/25" />
              <div className="absolute top-1/3 -left-32 h-[380px] w-[380px] rounded-full bg-cyan-400/10 blur-[110px] dark:bg-cyan-500/15" />
              <div className="absolute top-1/4 -right-32 h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-[120px] dark:bg-violet-600/18" />
              <div className="absolute inset-0 bg-medical-grid bg-[size:48px_48px] opacity-35 dark:opacity-20" />
            </div>
            <Navbar />
            <SearchModal />
            <main className="flex-1 pb-20 lg:pb-0">{children}</main>
            <Footer />
            <MobileBottomNav />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
