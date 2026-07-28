/**
 * Express application factory.
 *
 * Two entry points share it: `server.ts` (a long-lived Node process, used for
 * `npm run dev`, `npm start` and the container image) and `api/index.ts` (a
 * Vercel serverless function). Keeping the wiring here means the API behaves
 * identically in both, instead of existing only in the one that happens to run.
 */

import express, { type Express } from 'express';

import { resolveLedgerLocation, type LedgerLocation } from './ledger';
import { createLedger, type LedgerStore } from './ledgerStore';
import { createLedgerRouter } from './ledgerRoutes';
import {
  SessionManager,
  createAuthRouter,
  requireSession,
  sessionMiddleware,
  type AuthedRequest,
} from './auth';
import { createChatRouter } from './chatRoutes';

export interface AppBundle {
  app: Express;
  ledger: LedgerStore;
  location: LedgerLocation;
}

export function createApp(): AppBundle {
  const app = express();
  const { store: ledger, location } = createLedger(resolveLedgerLocation());
  const sessions = new SessionManager();

  app.use(express.json({ limit: '1mb' }));
  app.use(sessionMiddleware(sessions));

  app.get('/api/health', (_req, res) => {
    const integrity = ledger.verify();
    res.json({
      status: 'ok',
      ledgerEvents: integrity.checkedEvents,
      ledgerIntegrity: integrity.valid,
      headHash: integrity.headHash,
      storage: {
        durable: location.durable,
        kind: location.kind,
        reason: location.reason,
      },
    });
  });

  app.use('/api/auth', createAuthRouter(sessions));
  app.use('/api/chat', createChatRouter());

  // Ledger reads stay open so the observability views render before sign-in;
  // appends require a session because they extend the evidence chain.
  app.use('/api/ledger', (req: AuthedRequest, res, next) => {
    if (req.method === 'POST') {
      requireSession(req, res, next);
      return;
    }
    next();
  });
  app.use('/api/ledger', createLedgerRouter(ledger, location));

  // Unknown /api routes must answer as JSON rather than fall through to the SPA.
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Nieznany endpoint API' });
  });

  return { app, ledger, location };
}
