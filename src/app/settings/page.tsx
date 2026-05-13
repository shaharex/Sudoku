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
      <div className="app__loading app__loading--surface">
        <div className="app__spinner" />
      </div>
    );
  }

  return (
    <div className="app app--surface">
      <main className="settings">
        <section className="settings__intro">
          <h1 className="settings__title">Settings</h1>
          <p className="settings__subtitle">
            Configure your mindful practice and curate your mental pause experience.
          </p>
        </section>

        <div className="settings__sections">
          {/* Account */}
          <section>
            <h2 className="settings__section-title">Account</h2>
            <div className="settings__row">
              <span className="settings__label">Email Address</span>
              <span className="settings__value">{user?.email ?? '—'}</span>
            </div>
            <div className="settings__row">
              <Link href="/profile" className="settings__row-link">View Profile</Link>
              <svg className="settings__chevron" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </section>

          {/* Appearance */}
          <section>
            <h2 className="settings__section-title">Appearance</h2>
            <div className="settings__row">
              <div className="settings__row-info">
                <span className="settings__label">Interface Theme</span>
                <span className="settings__sublabel">Select your visual atmosphere</span>
              </div>
              <div className="settings__theme-toggle">
                <button
                  onClick={() => { if (theme !== 'light') toggleTheme(); }}
                  className={`settings__theme-option${theme === 'light' ? ' settings__theme-option--active' : ''}`}
                >
                  Light
                </button>
                <button
                  onClick={() => { if (theme !== 'dark') toggleTheme(); }}
                  className={`settings__theme-option${theme === 'dark' ? ' settings__theme-option--active' : ''}`}
                >
                  Dark
                </button>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section>
            <h2 className="settings__section-title">Notifications</h2>
            <div className="settings__row">
              <div className="settings__row-info">
                <span className="settings__label">Daily Puzzle Alert</span>
                <span className="settings__sublabel">Morning ritual reminders</span>
              </div>
              <label className="toggle">
                <input defaultChecked className="toggle__input" type="checkbox" />
                <span className="toggle__slider" />
              </label>
            </div>
            <div className="settings__row">
              <div className="settings__row-info">
                <span className="settings__label">Newsletter</span>
                <span className="settings__sublabel">Weekly editorial insights</span>
              </div>
              <label className="toggle">
                <input className="toggle__input" type="checkbox" />
                <span className="toggle__slider" />
              </label>
            </div>
          </section>

          {/* Session */}
          <section>
            <h2 className="settings__section-title">Session</h2>
            <button onClick={handleSignOut} className="settings__sign-out">
              Sign Out
            </button>
          </section>
        </div>

        <div className="settings__quote">
          <p className="settings__quote-text">
            &ldquo;Complexity is a choice, simplicity is an achievement.&rdquo;
          </p>
          <p className="settings__quote-attr">— The Editorial Philosophy</p>
        </div>
      </main>

      <footer className="app__footer">
        <div className="app__footer-inner">
          <div className="app__footer-brand">Sudoku</div>
          <div className="app__footer-nav">
            <Link href="#" className="app__footer-link">Privacy</Link>
            <Link href="#" className="app__footer-link">Terms</Link>
            <Link href="#" className="app__footer-link">Support</Link>
          </div>
          <p className="app__copy">© 2026 Sudoku Editorial.</p>
        </div>
      </footer>
    </div>
  );
}
