'use client';
import React, { Suspense, useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    const next = searchParams.get('next') ?? '/';
    router.push(next);
    router.refresh();
  }

  return (
    <form className="auth__form" onSubmit={handleSubmit}>
      <div className="auth__fieldset">
        <div className="auth__field">
          <label className="sr-only" htmlFor="email">Email or Username</label>
          <input
            id="email"
            type="email"
            placeholder="Email or Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="auth__input"
          />
        </div>
        <div className="auth__field">
          <label className="sr-only" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="auth__input"
          />
        </div>
      </div>

      {error && <p className="auth__error">{error}</p>}

      <div className="auth__actions">
        <button type="submit" disabled={loading} className="auth__submit">
          {loading ? 'Signing in…' : 'Next'}
        </button>
        <div className="auth__link-row">
          <Link href="/register" className="auth__link">
            Register
          </Link>
        </div>
      </div>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="auth">
      <main className="auth__main">
        <div className="auth__content">
          <header className="auth__brand-wrap">
            <Link href="/" className="pheader__brand" style={{ lineHeight: 1, textDecoration: 'none' }}>Su<span className="pheader__do">do</span><span className="pheader__ku">ku</span></Link>
          </header>

          <div className="auth__header">
            <h2 className="auth__title">Welcome back</h2>
            <p className="auth__subtitle">
              Continue your journey of curated mental pause.
            </p>
          </div>

          <Suspense fallback={<div className="auth__suspense" />}>
            <LoginForm />
          </Suspense>

          <div className="auth__dots">
            {[0, 1, 2].map((i) => (
              <div key={i} className="auth__dot" />
            ))}
          </div>
        </div>
      </main>

      <footer className="auth__footer">
        <div className="auth__footer-rule" />
        <div className="auth__footer-brand-wrap">
          <span className="auth__footer-brand">SUDOKU</span>
          <p className="auth__footer-subtitle">A MOMENT OF CURATED PAUSE</p>
        </div>
        <nav className="auth__nav">
          <Link href="#" className="auth__nav-link">Privacy</Link>
          <Link href="#" className="auth__nav-link">Terms</Link>
          <Link href="#" className="auth__nav-link">Support</Link>
        </nav>
      </footer>

      <div className="auth__noise" />
    </div>
  );
}
