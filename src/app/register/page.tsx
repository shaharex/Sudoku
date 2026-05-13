'use client';
import React, { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center px-lg py-xl">
        <div className="w-full max-w-md mx-auto text-center">
          <header className="mb-xl">
            <div className="mb-md">
              <span className="font-display-xl text-display-xl text-primary tracking-tight italic">
                Sudoku
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary">Create your account</h1>
            <p className="font-body-md text-on-surface-variant mt-sm">
              A moment of curated pause awaits.
            </p>
          </header>

          <form className="space-y-lg" onSubmit={handleSubmit}>
            <div className="space-y-md text-left">
              <div>
                <label
                  className="font-label-md text-label-md text-primary mb-xs block px-lg"
                  htmlFor="username"
                >
                  Full Name
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="Evelyn Vane"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full bg-surface-container-low border border-outline-variant/50 rounded-full px-lg py-md font-body-md text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary transition-all"
                />
              </div>
              <div>
                <label
                  className="font-label-md text-label-md text-primary mb-xs block px-lg"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="evelyn@editorial.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-surface-container-low border border-outline-variant/50 rounded-full px-lg py-md font-body-md text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary transition-all"
                />
              </div>
              <div>
                <label
                  className="font-label-md text-label-md text-primary mb-xs block px-lg"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full bg-surface-container-low border border-outline-variant/50 rounded-full px-lg py-md font-body-md text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary transition-all"
                />
              </div>
            </div>

            {error && (
              <p className="text-error font-label-sm text-label-sm text-center">{error}</p>
            )}

            <div className="pt-md">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-md rounded-full active:scale-[0.98] transition-transform hover:opacity-90 disabled:opacity-50"
              >
                {loading ? 'Creating account…' : 'Next'}
              </button>
            </div>
            <div className="pt-lg">
              <p className="font-body-md text-on-surface-variant">
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="text-primary font-semibold underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </form>

          <div className="mt-xxl flex justify-center gap-xl items-center opacity-40">
            <div className="h-px w-12 bg-outline" />
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
            </svg>
            <div className="h-px w-12 bg-outline" />
          </div>
        </div>
      </main>

      <footer className="flex flex-col md:flex-row justify-between items-center px-lg py-xl gap-md mx-auto w-full border-t border-outline-variant/30">
        <div className="font-label-sm text-label-sm text-on-surface-variant">
          © 2024 Sudoku. A Moment of Curated Pause.
        </div>
        <div className="flex gap-lg">
          <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-4 transition-all">Privacy</Link>
          <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-4 transition-all">Terms</Link>
          <Link href="#" className="font-label-sm text-label-sm text-secondary hover:text-primary underline underline-offset-4 transition-all">Support</Link>
        </div>
      </footer>
    </div>
  );
}
