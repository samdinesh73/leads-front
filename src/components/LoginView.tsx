'use client';

import React, { useEffect, useState } from 'react';
import { loginRequest, signInWithGoogle } from '@/lib/api';
import type { User } from '@/types/crm';

interface LoginViewProps {
  onSuccess: (token: string, user: User) => void;
}

export function LoginView({ onSuccess }: LoginViewProps) {
  const [email, setEmail] = useState('admin@leadscrm.com');
  const [password, setPassword] = useState('Leads@1234');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const oauthErr = params.get('error');
    if (oauthErr) {
      setError(`Google sign-in failed: ${oauthErr.replace(/_/g, ' ')}`);
    }
  }, []);

  async function handleGoogleSignIn() {
    setError('');
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.');
      setGoogleLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await loginRequest(email, password);
      onSuccess(data.token, data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  }

  function fillQuickAccount(accountEmail: string) {
    setEmail(accountEmail);
    setPassword('Leads@1234');
    setError('');
  }

  return (
    <div className="min-h-screen flex flex-col justify-center bg-[#f6f7f9] p-4 sm:p-6">
      <div className="max-w-[420px] w-full mx-auto">
        <div className="bg-white border border-[#dce1e7] rounded-[4px] border-t-[3px] border-t-[#08306e] p-6 sm:p-8">
          {/* Logo Header */}
          <div className="pb-5 mb-6 border-b border-[#eceff3]">
            <img
              src="/lead-logo.png"
              alt="Leads Management"
              className="h-12 w-auto object-contain mb-3"
            />
            <h1 className="text-base font-semibold text-[#111827] tracking-tight">
              CRM &amp; Telecalling Sign In
            </h1>
            <p className="text-xs text-[#6b7280] mt-0.5">
              Access lead distribution, call logs, and scheduled follow-ups.
            </p>
          </div>

          {error && (
            <div className="mb-4 px-3 py-2.5 bg-[#fef2f2] border border-[#fecaca] rounded-[3px] text-xs font-medium text-[#991b1b]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#374151] mb-1.5">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@leadscrm.com"
                className="w-full px-3 py-2 text-sm bg-white border border-[#c7cfd9] rounded-[3px] text-[#111827] placeholder-[#9ca3af] focus:outline-none focus:border-[#08306e]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#374151] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3 py-2 text-sm bg-white border border-[#c7cfd9] rounded-[3px] text-[#111827] placeholder-[#9ca3af] focus:outline-none focus:border-[#08306e]"
              />
            </div>

            <button
              type="submit"
              disabled={loading || googleLoading}
              className="w-full py-2.5 px-4 rounded-[3px] bg-[#08306e] hover:bg-[#062554] text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          {/* Divider + Google Sign-In */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#eceff3]" />
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#9ca3af]">
              or
            </span>
            <div className="h-px flex-1 bg-[#eceff3]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading || googleLoading}
            className="w-full py-2.5 px-4 rounded-[3px] bg-white hover:bg-[#f6f7f9] border border-[#c7cfd9] text-[#111827] text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60 cursor-pointer"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{googleLoading ? 'Redirecting to Google...' : 'Continue with Google'}</span>
          </button>

          {/* Demo Accounts */}
          <div className="mt-6 pt-5 border-t border-[#eceff3]">
            <p className="text-[11px] font-medium text-[#6b7280] mb-2">
              Demo accounts (Password: <span className="font-mono text-[#111827]">Leads@1234</span>)
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => fillQuickAccount('admin@leadscrm.com')}
                className="text-[11px] font-medium px-2 py-1.5 rounded-[3px] bg-[#f6f7f9] hover:bg-[#eceff3] text-[#08306e] border border-[#dce1e7] transition-colors cursor-pointer"
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => fillQuickAccount('priya@leadscrm.com')}
                className="text-[11px] font-medium px-2 py-1.5 rounded-[3px] bg-[#f6f7f9] hover:bg-[#eceff3] text-[#16732d] border border-[#dce1e7] transition-colors cursor-pointer"
              >
                Priya
              </button>
              <button
                type="button"
                onClick={() => fillQuickAccount('karthik@leadscrm.com')}
                className="text-[11px] font-medium px-2 py-1.5 rounded-[3px] bg-[#f6f7f9] hover:bg-[#eceff3] text-[#16732d] border border-[#dce1e7] transition-colors cursor-pointer"
              >
                Karthik
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-[#6b7280] mt-4">
          Leads CRM • Internal Operations Portal
        </p>
      </div>
    </div>
  );
}
