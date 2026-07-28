/**
 * Server-side operator sessions.
 *
 * The previous flow was a `setTimeout` in the browser that invented a user — no
 * server ever saw a login, so every "authenticated" screen was a client-side
 * suggestion. This module issues a real session: an HMAC-signed, httpOnly,
 * SameSite=Lax cookie that the server validates on each request.
 *
 * Two providers are supported:
 *   - GitHub OAuth, active only when GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET
 *     are configured. This is the genuine authorization-code flow.
 *   - Guest, a local unprivileged identity that is honestly labelled as such.
 *
 * There is deliberately no fallback that fakes a GitHub identity when OAuth is
 * unconfigured: an unconfigured provider reports itself unavailable.
 */

import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { Router, type Request, type Response, type NextFunction } from 'express';

export type AuthProvider = 'GitHub' | 'Guest';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  provider: AuthProvider;
  avatarUrl: string;
  issuedAt: number;
}

export interface AuthedRequest extends Request {
  session?: SessionUser;
}

const COOKIE_NAME = 'ma_session';
const OAUTH_STATE_COOKIE = 'ma_oauth_state';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12h
const OAUTH_STATE_TTL_MS = 10 * 60 * 1000;

function base64url(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

/** Ephemeral secret when none is configured: sessions simply do not survive a restart. */
function resolveSecret(): string {
  const configured = process.env.SESSION_SECRET;
  if (configured && configured.length >= 16) return configured;
  if (process.env.NODE_ENV === 'production') {
    console.warn(
      '[auth] SESSION_SECRET is unset or too short; generating an ephemeral key. ' +
        'Sessions will be invalidated on restart and will not work across replicas.'
    );
  }
  return randomBytes(32).toString('hex');
}

export class SessionManager {
  private secret = resolveSecret();
  public readonly secretConfigured = Boolean(
    process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
  );

  public sign(user: SessionUser): string {
    const body = base64url(JSON.stringify(user));
    const mac = createHmac('sha256', this.secret).update(body).digest('base64url');
    return `${body}.${mac}`;
  }

  public verify(token: string | undefined): SessionUser | null {
    if (!token) return null;
    const [body, mac] = token.split('.');
    if (!body || !mac) return null;

    const expected = createHmac('sha256', this.secret).update(body).digest('base64url');
    const given = Buffer.from(mac);
    const want = Buffer.from(expected);
    if (given.length !== want.length || !timingSafeEqual(given, want)) return null;

    try {
      const user = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SessionUser;
      if (!user.issuedAt || Date.now() - user.issuedAt > SESSION_TTL_MS) return null;
      return user;
    } catch {
      return null;
    }
  }

  /**
   * CSRF state for the OAuth round trip, carried as a signed value rather than
   * server-side memory: on a serverless platform the callback may be handled by
   * a different instance than the one that started the flow, and an in-memory
   * set would reject every legitimate login.
   */
  public issueState(): string {
    const nonce = randomBytes(16).toString('hex');
    const issuedAt = Date.now().toString(36);
    const body = `${nonce}.${issuedAt}`;
    const mac = createHmac('sha256', this.secret).update(body).digest('base64url');
    return `${body}.${mac}`;
  }

  public verifyState(state: string | undefined): boolean {
    if (!state) return false;
    const parts = state.split('.');
    if (parts.length !== 3) return false;

    const [nonce, issuedAt, mac] = parts;
    const expected = createHmac('sha256', this.secret).update(`${nonce}.${issuedAt}`).digest('base64url');
    const given = Buffer.from(mac);
    const want = Buffer.from(expected);
    if (given.length !== want.length || !timingSafeEqual(given, want)) return false;

    const issued = parseInt(issuedAt, 36);
    return Number.isFinite(issued) && Date.now() - issued < OAUTH_STATE_TTL_MS;
  }
}

/** Minimal cookie parsing; the app has no other cookie needs. */
function readCookie(req: Request, name: string): string | undefined {
  const header = req.headers.cookie;
  if (!header) return undefined;
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return undefined;
}

function setSessionCookie(res: Response, token: string) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_TTL_MS / 1000}${secure}`
  );
}

function setOAuthStateCookie(res: Response, state: string) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `${OAUTH_STATE_COOKIE}=${encodeURIComponent(state)}; HttpOnly; Path=/api/auth; SameSite=Lax; Max-Age=${OAUTH_STATE_TTL_MS / 1000}${secure}`
  );
}

function clearSessionCookie(res: Response) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`);
}

export function githubOAuthConfigured(): boolean {
  return Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET);
}

/** Attaches `req.session` when the request carries a valid signed cookie. */
export function sessionMiddleware(sessions: SessionManager) {
  return (req: AuthedRequest, _res: Response, next: NextFunction) => {
    req.session = sessions.verify(readCookie(req, COOKIE_NAME)) ?? undefined;
    next();
  };
}

/** Rejects unauthenticated requests; use on anything that mutates state. */
export function requireSession(req: AuthedRequest, res: Response, next: NextFunction) {
  if (!req.session) {
    res.status(401).json({ error: 'Wymagana sesja operatora (authentication required)' });
    return;
  }
  next();
}

/** Deterministic SVG monogram, mirroring the client-side avatar helper. */
function monogramAvatar(seed: string): string {
  const initials = seed.trim().slice(0, 2).toUpperCase() || '??';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">` +
    `<rect width="96" height="96" fill="#1c1710"/>` +
    `<text x="48" y="49" fill="#d4af37" font-family="Georgia,serif" font-size="34" font-weight="bold" ` +
    `text-anchor="middle" dominant-baseline="central">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function createAuthRouter(sessions: SessionManager): Router {
  const router = Router();

  router.get('/providers', (_req: Request, res: Response) => {
    res.json({
      github: githubOAuthConfigured(),
      guest: true,
      // False means the signing key is regenerated per process, so sessions do
      // not survive a restart and break outright across serverless instances.
      stableSessionKey: sessions.secretConfigured,
      // Google and Discord were offered by the old mock UI without any backing
      // implementation; they are reported unavailable rather than faked.
      google: false,
      discord: false,
    });
  });

  // Returns 200 with a null user rather than 401: "not signed in yet" is the
  // normal first load, not an error worth logging in the browser console.
  router.get('/me', (req: AuthedRequest, res: Response) => {
    res.json({ user: req.session ?? null });
  });

  router.post('/guest', (req: Request, res: Response) => {
    const requested = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const name = (requested || 'Operator Gość').slice(0, 64);

    const user: SessionUser = {
      id: `guest-${randomBytes(6).toString('hex')}`,
      name,
      email: 'guest@atelier-live.local',
      provider: 'Guest',
      avatarUrl: monogramAvatar(name),
      issuedAt: Date.now(),
    };

    setSessionCookie(res, sessions.sign(user));
    res.json({ user });
  });

  router.post('/logout', (_req: Request, res: Response) => {
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  router.get('/github/start', (req: Request, res: Response) => {
    if (!githubOAuthConfigured()) {
      res.status(503).json({
        error: 'GitHub OAuth nie jest skonfigurowany. Ustaw GITHUB_CLIENT_ID i GITHUB_CLIENT_SECRET.',
      });
      return;
    }

    const state = sessions.issueState();
    setOAuthStateCookie(res, state);
    const redirectUri =
      process.env.GITHUB_REDIRECT_URI || `${req.protocol}://${req.get('host')}/api/auth/github/callback`;

    const url = new URL('https://github.com/login/oauth/authorize');
    url.searchParams.set('client_id', process.env.GITHUB_CLIENT_ID!);
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('scope', 'read:user user:email');
    url.searchParams.set('state', state);

    res.redirect(url.toString());
  });

  router.get('/github/callback', async (req: Request, res: Response) => {
    if (!githubOAuthConfigured()) {
      res.status(503).send('GitHub OAuth nie jest skonfigurowany.');
      return;
    }
    const state = typeof req.query.state === 'string' ? req.query.state : undefined;
    const cookieState = readCookie(req, OAUTH_STATE_COOKIE);
    if (!sessions.verifyState(state) || !cookieState || cookieState !== state) {
      res.status(400).send('Nieprawidłowy lub wygasły parametr state (możliwa próba CSRF).');
      return;
    }
    const code = typeof req.query.code === 'string' ? req.query.code : '';
    if (!code) {
      res.status(400).send('Brak parametru code.');
      return;
    }

    try {
      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: process.env.GITHUB_REDIRECT_URI,
        }),
      });
      const tokenBody = (await tokenRes.json()) as { access_token?: string; error_description?: string };
      if (!tokenBody.access_token) {
        res.status(401).send(`Wymiana kodu nie powiodła się: ${tokenBody.error_description ?? 'brak tokenu'}`);
        return;
      }

      const profileRes = await fetch('https://api.github.com/user', {
        headers: {
          Authorization: `Bearer ${tokenBody.access_token}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'michael-angelo-pro',
        },
      });
      const profile = (await profileRes.json()) as { id?: number; login?: string; name?: string; email?: string };
      if (!profile.login) {
        res.status(502).send('GitHub nie zwrócił profilu użytkownika.');
        return;
      }

      const user: SessionUser = {
        id: `github-${profile.id}`,
        name: profile.name || profile.login,
        email: profile.email || `${profile.login}@users.noreply.github.com`,
        provider: 'GitHub',
        avatarUrl: monogramAvatar(profile.login),
        issuedAt: Date.now(),
      };

      setSessionCookie(res, sessions.sign(user));
      res.redirect('/');
    } catch (error) {
      console.error('[auth] GitHub OAuth callback failed:', error);
      res.status(502).send('Błąd komunikacji z GitHub OAuth.');
    }
  });

  return router;
}
