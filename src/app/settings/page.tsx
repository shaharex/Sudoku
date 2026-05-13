'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

export default function SettingsPage() {
  const { user, loading, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.push('/');
    router.refresh();
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-body-md">
      <header className="bg-surface border-b border-outline-variant/50 sticky top-0 z-50">
        <div className="flex justify-between items-center px-lg md:px-xxl py-md max-w-full">
          <Link
            href="/"
            className="font-display-xl text-primary tracking-tight italic"
            style={{ fontSize: '28px', textDecoration: 'none' }}
          >
            Sudoku
          </Link>
          <nav className="hidden md:flex items-center gap-lg">
            <Link href="/" className="text-secondary hover:text-primary transition-colors font-label-md text-label-md">Solve</Link>
            <Link href="/profile" className="text-secondary hover:text-primary transition-colors font-label-md text-label-md">Profile</Link>
            <span className="text-primary border-b border-primary pb-px font-label-md text-label-md">Settings</span>
          </nav>
        </div>
      </header>

      <main className="flex-grow w-full max-w-screen-md mx-auto px-lg py-xl md:py-xxl">
        <section className="mb-xl text-center">
          <h1 className="font-headline-lg text-headline-lg mb-sm">Settings</h1>
          <p className="text-on-surface-variant font-body-md max-w-sm mx-auto">
            Configure your mindful practice and curate your mental pause experience.
          </p>
        </section>

        <div className="space-y-xl">
          {/* Account */}
          <section>
            <h2 className="font-label-md text-label-md uppercase tracking-[0.2em] mb-md border-b border-outline-variant/30 pb-sm" style={{ fontSize: '12px' }}>
              Account
            </h2>
            <div>
              <div className="flex items-center justify-between py-md">
                <span className="font-label-md text-label-md">Email Address</span>
                <span className="text-secondary font-body-md" style={{ fontSize: '14px' }}>{user?.email ?? '—'}</span>
              </div>
              <div className="flex items-center justify-between py-md border-t border-outline-variant/10">
                <Link href="/profile" className="font-label-md text-label-md hover:opacity-70 transition-opacity" style={{ textDecoration: 'none' }}>
                  View Profile
                </Link>
                <svg className="w-4 h-4 text-outline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </section>

          {/* Appearance */}
          <section>
            <h2 className="font-label-md text-label-md uppercase tracking-[0.2em] mb-md border-b border-outline-variant/30 pb-sm" style={{ fontSize: '12px' }}>
              Appearance
            </h2>
            <div className="flex items-center justify-between py-md">
              <div>
                <span className="font-label-md text-label-md block">Interface Theme</span>
                <span className="text-secondary font-label-sm text-label-sm">Select your visual atmosphere</span>
              </div>
              <div className="flex bg-surface-container-low p-1 rounded-full gap-1">
                <button
                  onClick={() => { if (theme !== 'light') toggleTheme(); }}
                  className={`px-md py-xs rounded-full font-label-sm text-label-sm transition-colors ${
                    theme === 'light' ? 'bg-white text-primary shadow-sm' : 'text-secondary hover:text-primary'
                  }`}
                >
                  Light
                </button>
                <button
                  onClick={() => { if (theme !== 'dark') toggleTheme(); }}
                  className={`px-md py-xs rounded-full font-label-sm text-label-sm transition-colors ${
                    theme === 'dark' ? 'bg-white text-primary shadow-sm' : 'text-secondary hover:text-primary'
                  }`}
                >
                  Dark
                </button>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section>
            <h2 className="font-label-md text-label-md uppercase tracking-[0.2em] mb-md border-b border-outline-variant/30 pb-sm" style={{ fontSize: '12px' }}>
              Notifications
            </h2>
            <div>
              <div className="flex items-center justify-between py-md">
                <div>
                  <span className="font-label-md text-label-md block">Daily Puzzle Alert</span>
                  <span className="text-secondary font-label-sm text-label-sm">Morning ritual reminders</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox" />
                  <div className="w-11 h-6 bg-secondary-container rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>
              <div className="flex items-center justify-between py-md border-t border-outline-variant/10">
                <div>
                  <span className="font-label-md text-label-md block">Newsletter</span>
                  <span className="text-secondary font-label-sm text-label-sm">Weekly editorial insights</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input className="sr-only peer" type="checkbox" />
                  <div className="w-11 h-6 bg-secondary-container rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>
            </div>
          </section>

          {/* Session */}
          <section>
            <h2 className="font-label-md text-label-md uppercase tracking-[0.2em] mb-md border-b border-outline-variant/30 pb-sm" style={{ fontSize: '12px' }}>
              Session
            </h2>
            <div className="py-md">
              <button
                onClick={handleSignOut}
                className="font-label-md text-label-md text-error hover:opacity-70 transition-opacity"
              >
                Sign Out
              </button>
            </div>
          </section>
        </div>

        <div className="mt-xxl pt-xl border-t border-outline-variant/20">
          <p className="font-headline-md italic text-center text-on-surface-variant">
            &ldquo;Complexity is a choice, simplicity is an achievement.&rdquo;
          </p>
          <p className="font-label-sm text-label-sm text-secondary text-center mt-sm">— The Editorial Philosophy</p>
        </div>
      </main>

      <footer className="bg-surface border-t border-outline-variant/30">
        <div className="flex flex-col md:flex-row justify-between items-center px-lg py-xl gap-md max-w-screen-md mx-auto">
          <div className="font-headline-md text-headline-md text-primary">Sudoku</div>
          <div className="flex gap-lg">
            <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-4">Privacy</Link>
            <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-4">Terms</Link>
            <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-4">Support</Link>
          </div>
          <p className="font-label-sm text-label-sm text-on-surface-variant">© 2024 Sudoku Editorial.</p>
        </div>
      </footer>
    </div>
  );
}
