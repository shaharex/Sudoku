'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNewGame } from '../context/NewGameContext';

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

export function PersistentHeader() {
  const { theme, toggleTheme } = useTheme();
  const { user, loading } = useAuth();
  const { trigger } = useNewGame();
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/login' || pathname === '/register') return null;

  function handleNewGame() {
    if (pathname === '/') {
      trigger();
    } else {
      router.push('/');
    }
  }

  return (
    <header className="pheader">
      <div className="pheader__inner">
        <Link href="/" className="pheader__brand">
          Su<span className="pheader__do">do</span><span className="pheader__ku">ku</span>
        </Link>
        <div className="pheader__controls">
          <Link href="/daily" className="pheader__daily-link">Daily</Link>
          <button
            className="pheader__icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          {!loading && (
            <Link
              href={user ? '/profile' : '/login'}
              className="pheader__icon-btn"
              aria-label={user ? 'View profile' : 'Sign in'}
              style={{ textDecoration: 'none' }}
            >
              {user ? (
                <span style={{ fontSize: '13px', fontWeight: 600, lineHeight: 1 }}>
                  {(user.email ?? 'U').charAt(0).toUpperCase()}
                </span>
              ) : (
                <UserIcon />
              )}
            </Link>
          )}
          <button className="pheader__new-game" onClick={handleNewGame}>
            New Game
          </button>
        </div>
      </div>
    </header>
  );
}
