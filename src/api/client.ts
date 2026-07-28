/**
 * Typed client for the kernel's HTTP API. Everything goes through the same
 * origin, and session cookies ride along automatically (`credentials: same-origin`).
 */

export interface ApiLedgerEvent {
  sequence: number;
  eventId: string;
  missionId: string;
  eventType: string;
  actor: string;
  timestamp: string;
  payload: Record<string, unknown>;
  prevHash: string;
  currentHash: string;
}

export interface IntegrityReport {
  valid: boolean;
  checkedEvents: number;
  brokenAtSequence?: number;
  reason?: string;
  headHash: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  provider: 'GitHub' | 'Guest';
  avatarUrl: string;
  issuedAt: number;
}

export interface AuthProviders {
  github: boolean;
  guest: boolean;
  google: boolean;
  discord: boolean;
  /** False when the server signs sessions with a per-process throwaway key. */
  stableSessionKey: boolean;
}

export interface StorageInfo {
  durable: boolean;
  kind: 'persistent-volume' | 'ephemeral-tmp' | 'memory';
  reason?: string;
}

export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
    ...init,
  });

  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      if (body?.error) detail = body.error;
    } catch {
      // Non-JSON error body; the status alone is the message.
    }
    throw new ApiError(detail, res.status);
  }

  return (await res.json()) as T;
}

export const api = {
  health: () =>
    request<{ status: string; ledgerEvents: number; ledgerIntegrity: boolean; headHash: string }>(
      '/api/health'
    ),

  authProviders: () => request<AuthProviders>('/api/auth/providers'),

  currentUser: () => request<{ user: SessionUser | null }>('/api/auth/me'),

  loginAsGuest: (name: string) =>
    request<{ user: SessionUser }>('/api/auth/guest', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),

  logout: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  listLedgerEvents: (params: { missionId?: string; after?: number; limit?: number } = {}) => {
    const query = new URLSearchParams();
    if (params.missionId) query.set('missionId', params.missionId);
    if (params.after !== undefined) query.set('after', String(params.after));
    if (params.limit !== undefined) query.set('limit', String(params.limit));
    const suffix = query.toString() ? `?${query}` : '';
    return request<{
      events: ApiLedgerEvent[];
      headHash: string;
      total: number;
      storage: StorageInfo;
    }>(`/api/ledger/events${suffix}`);
  },

  appendLedgerEvent: (input: { missionId: string; eventType: string; payload: Record<string, unknown> }) =>
    request<ApiLedgerEvent>('/api/ledger/events', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  verifyLedger: () => request<IntegrityReport>('/api/ledger/verify'),

  proofBundle: (missionId?: string) => {
    const suffix = missionId ? `?missionId=${encodeURIComponent(missionId)}` : '';
    return request<Record<string, unknown>>(`/api/ledger/proof-bundle${suffix}`);
  },
};
