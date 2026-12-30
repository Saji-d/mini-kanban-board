'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { FieldError, Input, Label } from '@/components/ui/Input';
import { ApiError } from '@/lib/api-client';
import { useAuth } from '@/lib/auth-context';

// Public, shared demo accounts (also listed in the README).
const DEMO_PASSWORD = 'MiniKanbanDemo1!';
const DEMO_ACCOUNTS = [
  { role: 'Owner', email: 'demo.owner@mini-kanban.app', can: 'Full control' },
  { role: 'Editor', email: 'demo.editor@mini-kanban.app', can: 'Edit tasks' },
  { role: 'Viewer', email: 'demo.viewer@mini-kanban.app', can: 'Read only' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function signIn(email: string, password: string) {
    setError(null);
    setIsSubmitting(true);
    try {
      await login(email, password);
      router.push('/boards');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    signIn(email, password);
  }

  function signInAsDemo(demoEmail: string) {
    setEmail(demoEmail);
    setPassword(DEMO_PASSWORD);
    signIn(demoEmail, DEMO_PASSWORD);
  }

  return (
    <>
      <h2 className="mb-4 font-display text-sm font-medium text-ink-muted">Sign in to your account</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <FieldError>{error}</FieldError>
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Sign in
        </Button>
      </form>
      <div className="mt-5 border-t border-ink-muted/20 pt-4">
        <p className="mb-2 text-xs font-medium text-ink-muted">Try a demo account (one click)</p>
        <ul className="space-y-2">
          {DEMO_ACCOUNTS.map((account) => (
            <li key={account.role}>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => signInAsDemo(account.email)}
                className="w-full rounded-md border border-ink-muted/20 px-3 py-2 text-left text-xs text-ink-muted hover:border-accent disabled:opacity-50"
              >
                <span className="flex justify-between">
                  <span className="font-medium text-accent">{account.role}</span>
                  <span>{account.can}</span>
                </span>
                <span className="mt-0.5 block break-all font-mono">{account.email}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-ink-muted">
          Password for all: <span className="font-mono">{DEMO_PASSWORD}</span>
        </p>
      </div>
      <p className="mt-4 text-center text-xs text-ink-muted">
        No account?{' '}
        <Link href="/register" className="font-medium text-accent hover:text-accent-hover hover:underline">
          Create one
        </Link>
      </p>
    </>
  );
}
