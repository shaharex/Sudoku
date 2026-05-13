'use client';
import React, { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function DarkGridArt() {
  const N = 10, cs = 9, gap = 1.5, pad = 5;
  const step = cs + gap;
  const dim = pad * 2 + N * cs + (N - 1) * gap;
  const empty = new Set([
    '1,3','1,4','1,5','1,6',
    '2,2','2,3','2,4','2,5','2,6',
    '3,2','3,3',
    '4,2',
    '5,2','5,3','5,4',
    '6,2','6,3','6,4','6,5',
    '7,2','7,3',
    '8,3','8,4','8,5',
  ]);
  const cells: React.ReactElement[] = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (!empty.has(`${r},${c}`)) {
        cells.push(
          <rect key={`${r},${c}`} x={pad + c * step} y={pad + r * step}
            width={cs} height={cs} rx={2.5} fill="var(--on-surface)" />
        );
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${dim} ${dim}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width={dim} height={dim} fill="var(--bg)" />
      {cells}
    </svg>
  );
}

function LightGridArt() {
  const N = 10, cs = 8, gap = 2, pad = 4;
  const step = cs + gap;
  const dim = pad * 2 + N * cs + (N - 1) * gap;
  const filled = new Set([
    '1,5','1,6','2,5','2,6',
    '2,3','2,4','3,3','3,4',
    '3,2','4,2','4,3','4,4',
    '5,3','5,4',
    '4,6','4,7','5,6','5,7',
    '7,2','7,3','7,4','7,5','7,6',
    '8,2','8,3','8,4','8,5','8,6',
    '7,8','7,9','8,8','8,9',
  ]);
  const lines: React.ReactElement[] = [];
  for (let i = 0; i <= N; i++) {
    const p = pad + i * step - gap / 2;
    lines.push(
      <line key={`h${i}`} x1={pad - gap/2} y1={p} x2={dim - pad + gap/2} y2={p}
        stroke="var(--outline-variant)" strokeWidth={0.6} />,
      <line key={`v${i}`} x1={p} y1={pad - gap/2} x2={p} y2={dim - pad + gap/2}
        stroke="var(--outline-variant)" strokeWidth={0.6} />
    );
  }
  const cells: React.ReactElement[] = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (filled.has(`${r},${c}`)) {
        cells.push(
          <rect key={`${r},${c}`} x={pad + c * step} y={pad + r * step}
            width={cs} height={cs} rx={2.5} fill="var(--on-surface)" />
        );
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${dim} ${dim}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width={dim} height={dim} fill="var(--surface-low)" />
      {lines}
      {cells}
    </svg>
  );
}

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error: signUpError } = await supabase.auth.signUp({ email, password });

    if (signUpError || !data.user) {
      setError(signUpError?.message ?? 'Registration failed');
      setLoading(false);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({ id: data.user.id, username } as any);

    if (profileError) {
      setError(profileError.message);
      setLoading(false);
      return;
    }

    router.push('/');
    router.refresh();
  }

  return (
    <div className="auth">
      <main className="auth__main">
        <div className="auth__content auth__content--wide">
          <header className="auth__brand-wrap auth__brand-wrap--block">
            <Link href="/" className="pheader__brand" style={{ lineHeight: 1, textDecoration: 'none' }}>Su<span className="pheader__do">do</span><span className="pheader__ku">ku</span></Link>
            <div className="auth__header">
              <h2 className="auth__title">Create your account</h2>
              <p className="auth__subtitle">A moment of curated pause awaits.</p>
            </div>
          </header>

          <form className="auth__form" onSubmit={handleSubmit}>
            <div className="auth__fieldset">
              <div className="auth__field">
                <label className="auth__label" htmlFor="username">Full Name</label>
                <input
                  id="username"
                  type="text"
                  placeholder="Evelyn Vane"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="auth__input"
                />
              </div>
              <div className="auth__field">
                <label className="auth__label" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="evelyn@editorial.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="auth__input"
                />
              </div>
              <div className="auth__field">
                <label className="auth__label" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="auth__input"
                />
              </div>
            </div>

            {error && <p className="auth__error">{error}</p>}

            <div className="auth__actions">
              <button type="submit" disabled={loading} className="auth__submit">
                {loading ? 'Creating account…' : 'Next'}
              </button>
            </div>

            <p className="auth__alt-line">
              Already have an account?{' '}
              <Link href="/login">Sign in</Link>
            </p>
          </form>

          <div className="auth__divider">
            <div className="auth__divider-rule" />
            <svg className="auth__divider-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
            </svg>
            <div className="auth__divider-rule" />
          </div>

          <div className="auth__placeholders">
            <div className="auth__placeholder" aria-hidden><DarkGridArt /></div>
            <div className="auth__placeholder" aria-hidden><LightGridArt /></div>
          </div>
        </div>
      </main>

      <footer className="auth__footer--row">
        <div className="auth__copy">
          © 2026 Sudoku. A Moment of Curated Pause.
        </div>
        <nav className="auth__nav">
          <Link href="#" className="auth__nav-link">Privacy</Link>
          <Link href="#" className="auth__nav-link">Terms</Link>
          <Link href="#" className="auth__nav-link">Support</Link>
        </nav>
      </footer>
    </div>
  );
}
