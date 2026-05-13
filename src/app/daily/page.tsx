'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import moment from 'moment';
import { SudokuProvider, useSudokuContext } from '../../context/SudokuContext';
import { GameSection } from '../../components/layout/GameSection';
import { useAuth } from '../../context/AuthContext';
import { createClient } from '../../lib/supabase';
import { getDailySudoku } from '../../solver/UniqueSudoku';
import './daily.css';

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86400000);
}

function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

function getInitials(name: string): string {
  return (
    name
      .split(/\s+/)
      .map(n => n[0] ?? '')
      .join('')
      .toUpperCase()
      .slice(0, 2) || '?'
  );
}

type LeaderboardRow = {
  user_id: string;
  time_seconds: number;
  username: string | null;
};

export default function DailyPage() {
  return (
    <SudokuProvider>
      <DailyGame />
    </SudokuProvider>
  );
}

function DailyGame() {
  const {
    gameArray, setGameArray,
    initArray, setInitArray,
    cellSelected, setCellSelected,
    numberSelected, setNumberSelected,
    setTimeGameStarted,
    setWon,
  } = useSudokuContext();

  const { user, loading: authLoading } = useAuth();
  const supabase = createClient();

  const [solvedArray, setSolvedArray] = useState<string[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([]);
  const [personalRecord, setPersonalRecord] = useState<number | null>(null);
  const [completionModal, setCompletionModal] = useState<{ rank: number; time: number } | null>(null);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);

  const startRef = useRef<number>(Date.now());
  const solvedRef = useRef(false);
  const today = getTodayStr();

  // Init puzzle
  useEffect(() => {
    const [init, solved] = getDailySudoku(today);
    setInitArray(init);
    setGameArray(init);
    setSolvedArray(solved);
    setTimeGameStarted(moment());
    setCellSelected(-1);
    setNumberSelected('0');
    setWon(false);
    solvedRef.current = false;
    startRef.current = Date.now();
    setTimerRunning(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  // Check already completed today
  useEffect(() => {
    if (!user) return;
    supabase
      .from('daily_completions')
      .select('time_seconds')
      .eq('user_id', user.id)
      .eq('puzzle_date', today)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setAlreadyCompleted(true);
          setTimerRunning(false);
          setElapsed((data as { time_seconds: number }).time_seconds);
          solvedRef.current = true;
        }
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchLeaderboard = useCallback(async () => {
    const { data } = await supabase
      .from('daily_completions')
      .select('user_id, time_seconds, profiles(username)')
      .eq('puzzle_date', today)
      .order('time_seconds', { ascending: true })
      .limit(20);
    if (data) {
      setLeaderboard(
        (data as Array<{ user_id: string; time_seconds: number; profiles: { username: string } | null }>).map(row => ({
          user_id: row.user_id,
          time_seconds: row.time_seconds,
          username: row.profiles?.username ?? null,
        }))
      );
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [today]);

  useEffect(() => { fetchLeaderboard(); }, [fetchLeaderboard]);

  // Personal record (best time across all daily completions)
  useEffect(() => {
    if (!user) return;
    supabase
      .from('daily_completions')
      .select('time_seconds')
      .eq('user_id', user.id)
      .order('time_seconds', { ascending: true })
      .limit(1)
      .then(({ data }) => {
        if (data && data.length > 0) {
          setPersonalRecord((data[0] as { time_seconds: number }).time_seconds);
        }
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  function _isSolvedWith(tmp: string[]): boolean {
    return solvedArray.length > 0 && tmp.every((cell, i) => cell === solvedArray[i]);
  }

  async function _onSolve(timeTaken: number) {
    solvedRef.current = true;
    setTimerRunning(false);
    setWon(true);

    if (user && !alreadyCompleted) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await supabase.from('daily_completions').insert({
        user_id: user.id,
        puzzle_date: today,
        time_seconds: timeTaken,
      } as any);

      await fetchLeaderboard();

      const { data: rankData } = await supabase
        .from('daily_completions')
        .select('user_id')
        .eq('puzzle_date', today)
        .order('time_seconds', { ascending: true });

      const rank = rankData
        ? (rankData as Array<{ user_id: string }>).findIndex(r => r.user_id === user.id) + 1
        : 0;

      setCompletionModal({ rank, time: timeTaken });
      setPersonalRecord(prev => prev === null || timeTaken < prev ? timeTaken : prev);
      setAlreadyCompleted(true);
    } else {
      setCompletionModal({ rank: 0, time: timeTaken });
    }
  }

  function _fillCell(index: number, value: string) {
    if (solvedRef.current) return;
    if (initArray[index] !== '0') return;
    if (solvedArray.length === 0) return;

    const tmp = [...gameArray];
    tmp[index] = value;
    setGameArray(tmp);

    if (_isSolvedWith(tmp)) {
      _onSolve(Math.floor((Date.now() - startRef.current) / 1000));
    }
  }

  function onClickCell(idx: number) {
    setCellSelected(idx);
    if (numberSelected !== '0') {
      _fillCell(idx, numberSelected);
    }
  }

  function onClickNumber(n: string) {
    const next = n === numberSelected ? '0' : n;
    setNumberSelected(next);
    if (next !== '0' && cellSelected !== -1) {
      _fillCell(cellSelected, next);
    }
  }

  function onClickHint() {
    if (cellSelected !== -1 && solvedArray.length > 0) {
      _fillCell(cellSelected, solvedArray[cellSelected]);
    }
  }

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  if (!authLoading && !user) {
    return (
      <div className="app">
        <main className="daily">
          <div className="daily__hero">
            <div className="daily__hero-left">
              <h1 className="daily__title">Daily Challenge</h1>
              <p className="daily__date">{todayLabel}</p>
            </div>
            <p className="daily__tagline">One Puzzle. Every Day. Everyone.</p>
          </div>
          <hr className="daily__hr" />
          <div className="daily__gate">
            <div className="daily__gate-card">
              <p className="daily__gate-eyebrow">Today&apos;s puzzle awaits</p>
              <h2 className="daily__gate-title">Log in to Solve<br />Daily Challenge</h2>
              <p className="daily__gate-sub">Compete on the leaderboard and track your best times.</p>
              <a href="/login" className="daily__gate-btn">Log In</a>
              <a href="/register" className="daily__gate-link">No account? Register free</a>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <main className="daily">
        <div className="daily__hero">
          <div className="daily__hero-left">
            <h1 className="daily__title">Daily Challenge</h1>
            <p className="daily__date">{todayLabel}</p>
          </div>
          <p className="daily__tagline">One Puzzle. Every Day. Everyone.</p>
        </div>
        <hr className="daily__hr" />

        <div className="daily__content">
          {/* Left: Puzzle */}
          <div className="daily__puzzle-col">
            <div className="daily__puzzle-meta">
              <div className="daily__puzzle-left">
                <span className="daily__puzzle-num">Puzzle #{getDayOfYear()}</span>
                <span className="daily__badge">Hard</span>
              </div>
              <div className="daily__puzzle-timer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span className="daily__timer-text">{formatTime(elapsed)}</span>
              </div>
            </div>

            {alreadyCompleted && (
              <p className="daily__already-done">
                ✓ Solved today in {formatTime(elapsed)}
              </p>
            )}

            <GameSection onClick={onClickCell} />

            <div className="daily__numbers">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                <button
                  key={n}
                  className={`daily__num${numberSelected === String(n) ? ' daily__num--sel' : ''}`}
                  onClick={() => onClickNumber(String(n))}
                >
                  {n}
                </button>
              ))}
            </div>

            <div className="daily__actions">
              <button className="daily__action-btn" disabled>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                Notes
              </button>
              <button className="daily__action-btn" onClick={onClickHint}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                Hint
              </button>
            </div>
          </div>

          {/* Right: Leaderboard */}
          <div className="daily__lb-col">
            <h2 className="daily__lb-title">Leaderboard</h2>
            <p className="daily__lb-subtitle">Daily Challenge Rankings</p>

            <div className="daily__lb-list">
              {leaderboard.length === 0 ? (
                <p className="daily__lb-empty">No completions yet. Be the first!</p>
              ) : (
                leaderboard.map((entry, i) => {
                  const isMe = user?.id === entry.user_id;
                  const name = entry.username ?? 'Anonymous';
                  return (
                    <div
                      key={entry.user_id}
                      className={`daily__lb-row${isMe ? ' daily__lb-row--me' : ''}`}
                    >
                      <span className="daily__lb-rank">{String(i + 1).padStart(2, '0')}</span>
                      <span className="daily__lb-avatar">{getInitials(name)}</span>
                      <span className="daily__lb-name">{name}</span>
                      <span className="daily__lb-time">{formatTime(entry.time_seconds)}</span>
                    </div>
                  );
                })
              )}
            </div>

            {user && (
              <div className="daily__pr">
                <p className="daily__pr-label">Your Personal Record</p>
                <p className="daily__pr-time">
                  {personalRecord !== null ? formatTime(personalRecord) : '—'}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {completionModal && (
        <div className="daily__overlay" onClick={() => setCompletionModal(null)}>
          <div className="daily__modal" onClick={e => e.stopPropagation()}>
            <p className="daily__modal-title">Puzzle Complete</p>
            <p className="daily__modal-time">{formatTime(completionModal.time)}</p>
            <p className="daily__modal-time-label">Time</p>
            {completionModal.rank > 0 && (
              <p className="daily__modal-rank">You ranked #{completionModal.rank} today</p>
            )}
            <button className="daily__modal-btn" onClick={() => setCompletionModal(null)}>Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
