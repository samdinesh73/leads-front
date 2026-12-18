import { createAuthClient } from 'better-auth/react';
import { sentinelClient } from '@better-auth/infra/client';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const TOKEN_STORAGE_KEY = 'leads_crm_token_v1';

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

const AUTH_BASE_URL = `${API_BASE.replace(/\/+$/, '')}/auth`;

export const authClient = createAuthClient({
  baseURL: AUTH_BASE_URL,
  basePath: '/auth',
  plugins: [sentinelClient()],
  fetchOptions: {
    credentials: 'include',
    auth: {
      type: 'Bearer',
      token: () => getStoredToken() || undefined,
    },
    onSuccess: (ctx) => {
      const authToken =
        ctx.response.headers.get('set-auth-token') ||
        (ctx.data && typeof ctx.data === 'object' && 'token' in ctx.data
          ? String((ctx.data as { token?: string }).token || '')
          : '');
      if (authToken) {
        setStoredToken(authToken);
      }
    },
  },
});
