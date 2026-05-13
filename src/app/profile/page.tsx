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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const displayName = profile?.username ?? user?.email ?? 'Anonymous';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      <nav className="bg-surface/80 backdrop-blur-md flex justify-between items-center px-lg md:px-xxl py-md sticky top-0 z-50 border-b border-outline-variant/30">
        <Link href="/" className="font-display-xl text-primary tracking-tight italic" style={{ fontSize: '28px', textDecoration: 'none' }}>
          Sudoku
        </Link>
        <div className="hidden md:flex gap-lg items-center">
          <Link href="/" className="font-label-md text-label-md text-secondary hover:text-primary transition-colors">Solve</Link>
          <span className="font-label-md text-label-md text-primary border-b border-primary pb-px">Profile</span>
          <Link href="/settings" className="font-label-md text-label-md text-secondary hover:text-primary transition-colors">Settings</Link>
        </div>
        <Link href="/settings" className="font-label-md text-label-md text-secondary hover:text-primary transition-colors">Settings</Link>
      </nav>

      <main className="max-w-[1000px] mx-auto pt-xl px-lg pb-xxl">
        {/* Profile header */}
        <section className="flex flex-col md:flex-row items-center md:items-end gap-xl mb-xxl">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-surface-container-lowest bg-surface-container-high flex items-center justify-center shadow-xl flex-shrink-0">
            <span className="font-headline-lg text-headline-lg text-primary" style={{ fontSize: '48px' }}>
              {initial}
            </span>
          </div>

          <div className="flex-1 text-center md:text-left pb-sm">
            <h1 className="font-display-xl text-primary mb-xs tracking-tight" style={{ fontSize: '44px', lineHeight: 1.1 }}>
              {displayName}
            </h1>
            <p className="font-body-md text-secondary mb-md">{user?.email}</p>
            <div className="flex gap-lg justify-center md:justify-start">
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md">{stats.length}</span>
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-[0.2em]">Games Played</span>
              </div>
            </div>
          </div>

          <div className="flex gap-sm pb-sm">
            <Link
              href="/settings"
              className="px-lg py-md border border-primary font-label-md text-label-md uppercase tracking-[0.2em] rounded-full hover:bg-primary hover:text-on-primary transition-all duration-300"
              style={{ textDecoration: 'none' }}
            >
              Settings
            </Link>
          </div>
        </section>

        {/* Tabs */}
        <div className="border-b border-surface-dim mb-xl">
          <div className="flex gap-xl">
            <button className="pb-md font-label-md text-label-md border-b-2 border-primary text-primary px-sm uppercase tracking-[0.2em]">
              Games
            </button>
            <button className="pb-md font-label-md text-label-md border-b-2 border-transparent text-secondary px-sm uppercase tracking-[0.2em]">
              Stats
            </button>
          </div>
        </div>

        {/* Best times */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-md mb-xl">
          {DIFFICULTIES.map((diff) => (
            <div
              key={diff}
              className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-lg flex flex-col gap-sm"
            >
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-[0.2em]">{diff}</span>
              <span className="font-headline-lg text-headline-lg text-primary">
                {bestTimes[diff] !== null ? formatTime(bestTimes[diff]!) : '—'}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Best time</span>
            </div>
          ))}
        </section>

        {/* Games list or empty state */}
        {stats.length === 0 ? (
          <section className="py-xxl flex flex-col items-center justify-center text-center bg-surface-container-lowest/50 rounded-lg border border-outline-variant/30 relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage: 'linear-gradient(#e0e0dc 1px, transparent 1px), linear-gradient(90deg, #e0e0dc 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            <div className="relative z-10 flex flex-col items-center px-lg">
              <div className="w-24 h-24 mb-lg flex items-center justify-center bg-surface border border-surface-dim rounded-full">
                <svg className="w-12 h-12 text-primary opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                </svg>
              </div>
              <h2 className="font-display-xl text-display-xl mb-md italic text-primary">Your games, on display</h2>
              <p className="font-body-lg text-body-lg text-secondary max-w-lg mb-xl">
                Every completed challenge, every masterstroke of logic, archived here for your records. Start your first session today.
              </p>
              <Link
                href="/"
                className="px-xl py-md bg-primary text-on-primary rounded-full font-label-md text-label-md uppercase tracking-[0.3em] hover:opacity-90 transition-opacity"
                style={{ textDecoration: 'none' }}
              >
                Explore Puzzles
              </Link>
            </div>
          </section>
        ) : (
          <div className="space-y-0">
            {stats.slice(0, 20).map((stat, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-md border-b border-outline-variant/10"
              >
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest w-20">
                  {stat.difficulty}
                </span>
                <span className="font-headline-md text-headline-md text-primary">
                  {formatTime(stat.completion_time_seconds)}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {new Date(stat.completed_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-surface-container-lowest border-t border-surface-dim mt-xxl">
        <div className="flex flex-col md:flex-row justify-between items-center px-lg md:px-xxl py-xl gap-md max-w-[1200px] mx-auto">
          <div className="flex flex-col gap-xs items-center md:items-start">
            <span className="font-display-xl text-primary" style={{ fontSize: '20px' }}>Sudoku</span>
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">© 2024 Sudoku Editorial. A Moment of Curated Pause.</p>
          </div>
          <div className="flex gap-lg">
            <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-8 transition-all">Privacy</Link>
            <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-8 transition-all">Terms</Link>
            <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-8 transition-all">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
