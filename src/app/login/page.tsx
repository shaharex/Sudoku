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
    <form className="space-y-lg" onSubmit={handleSubmit}>
      <div className="space-y-md">
        <div className="relative">
          <label className="sr-only" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-lg py-md rounded-full border border-outline/40 bg-surface focus:border-primary focus:ring-0 font-body-md text-body-md placeholder:text-outline placeholder:opacity-60 transition-all duration-300 outline-none"
          />
        </div>
        <div className="relative">
          <label className="sr-only" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-lg py-md rounded-full border border-outline/40 bg-surface focus:border-primary focus:ring-0 font-body-md text-body-md placeholder:text-outline placeholder:opacity-60 transition-all duration-300 outline-none"
          />
        </div>
      </div>

      {error && (
        <p className="text-error font-label-sm text-label-sm text-center">{error}</p>
      )}

      <div className="space-y-md pt-sm">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-on-primary font-label-md text-label-md py-md rounded-full hover:opacity-90 active:scale-[0.98] transition-all duration-300 tracking-widest disabled:opacity-50"
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
        <div className="text-center">
          <Link
            href="/register"
            className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors underline underline-offset-4 decoration-outline/30"
          >
            Create an account
          </Link>
        </div>
      </div>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background selection:bg-primary-fixed-dim">
      <header className="w-full flex justify-center pt-xl">
        <div className="flex flex-col items-center gap-xs">
          <h1 className="font-display-xl text-display-xl text-primary tracking-tight italic">Sudoku</h1>
          <div className="w-12 h-px bg-primary opacity-20" />
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-lg py-xl">
        <div className="w-full max-w-[420px] space-y-lg">
          <div className="text-center space-y-sm">
            <h2 className="font-headline-lg text-headline-lg text-primary">Welcome back</h2>
            <p className="font-body-md text-body-md text-secondary max-w-[280px] mx-auto">
              Continue your journey of curated mental pause.
            </p>
          </div>

          <Suspense fallback={<div className="h-48" />}>
            <LoginForm />
          </Suspense>

          <div className="flex justify-center pt-md opacity-20">
            <div className="flex gap-unit">
              {[0, 1, 2].map((i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-primary" />
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full flex flex-col items-center pb-xl space-y-md">
        <div className="h-px w-24 bg-outline-variant opacity-30" />
        <div className="text-center space-y-xs">
          <span className="font-headline-md text-headline-md text-primary tracking-[0.4em]">SUDOKU</span>
          <p className="font-label-sm text-label-sm text-on-surface-variant opacity-60">
            A MOMENT OF CURATED PAUSE
          </p>
        </div>
        <nav className="flex gap-lg pt-md">
          <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors">Privacy</Link>
          <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors">Terms</Link>
          <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors">Support</Link>
        </nav>
      </footer>

      <div
        className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}
      />
    </div>
  );
}
