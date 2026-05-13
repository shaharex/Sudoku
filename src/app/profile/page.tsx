'use client';
import React, { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

type Profile = { username: string; created_at: string };
type GameStat = { difficulty: string; completion_time_seconds: number; completed_at: string };

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const;

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const supabase = createClient();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<GameStat[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?next=/profile');
      return;
    }
    if (!user) return;

    async function fetchData() {
      const [profileRes, statsRes] = await Promise.all([
        supabase.from('profiles').select('username, created_at').eq('id', user!.id).single(),
        supabase
          .from('game_stats')
          .select('difficulty, completion_time_seconds, completed_at')
          .eq('user_id', user!.id)
          .order('completed_at', { ascending: false }),
      ]);
      setProfile(profileRes.data ?? null);
      setStats(statsRes.data ?? []);
      setDataLoading(false);
    }

    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading]);

  const bestTimes = DIFFICULTIES.reduce((acc, diff) => {
    const times = stats.filter((s) => s.difficulty === diff).map((s) => s.completion_time_seconds);
    acc[diff] = times.length > 0 ? Math.min(...times) : null;
    return acc;
  }, {} as Record<string, number | null>);

  if (authLoading || dataLoading) {
    return (
      <div className="app__loading">
        <div className="app__spinner" />
      </div>
    );
  }

  const displayName = profile?.username ?? user?.email ?? 'Anonymous';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="app">
      <main className="profile">
        {/* Hero */}
        <section className="profile__hero">
          <div className="profile__avatar">
            <span className="profile__avatar-text">{initial}</span>
          </div>

          <div className="profile__hero-info">
            <h1 className="profile__name">{displayName}</h1>
            <p className="profile__email">{user?.email}</p>
            <div className="profile__stats">
              <div className="profile__stat">
                <span className="profile__stat-value">{stats.length}</span>
                <span className="profile__stat-label">Games Played</span>
              </div>
            </div>
          </div>

          <div className="profile__hero-actions">
            <Link href="/settings" className="profile__settings-button">
              Settings
            </Link>
          </div>
        </section>

        {/* Tabs */}
        <div className="profile__tabs">
          <button className="profile__tab profile__tab--active">Games</button>
          <button className="profile__tab">Stats</button>
        </div>

        {/* Best times */}
        <section className="profile__best-times">
          {DIFFICULTIES.map((diff) => (
            <div key={diff} className="profile__best-time">
              <span className="profile__best-time-label">{diff}</span>
              <span className="profile__best-time-value">
                {bestTimes[diff] !== null ? formatTime(bestTimes[diff]!) : '—'}
              </span>
              <span className="profile__best-time-sub">Best time</span>
            </div>
          ))}
        </section>

        {/* Games list or empty state */}
        {stats.length === 0 ? (
          <section className="profile__empty">
            <div className="profile__empty-grid" />
            <div className="profile__empty-content">
              <div className="profile__empty-icon-wrap">
                <svg className="profile__empty-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                </svg>
              </div>
              <h2 className="profile__empty-title">Your games, on display</h2>
              <p className="profile__empty-text">
                Every completed challenge, every masterstroke of logic, archived here for your records. Start your first session today.
              </p>
              <Link href="/" className="profile__empty-cta">Explore Puzzles</Link>
            </div>
          </section>
        ) : (
          <div className="profile__games">
            {stats.slice(0, 20).map((stat, i) => (
              <div key={i} className="profile__game">
                <span className="profile__game-diff">{stat.difficulty}</span>
                <span className="profile__game-time">
                  {formatTime(stat.completion_time_seconds)}
                </span>
                <span className="profile__game-date">
                  {new Date(stat.completed_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="app__footer app__footer--bare">
        <div className="app__footer-inner app__footer-inner--wide">
          <div className="app__footer-meta">
            <span className="app__footer-brand app__footer-brand--small">Sudoku</span>
            <p className="app__copy app__copy--label">© 2026 Sudoku Editorial. A Moment of Curated Pause.</p>
          </div>
          <div className="app__footer-nav">
            <Link href="#" className="app__footer-link">Privacy</Link>
            <Link href="#" className="app__footer-link">Terms</Link>
            <Link href="#" className="app__footer-link">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
