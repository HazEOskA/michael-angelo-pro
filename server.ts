import express from 'express';
import path from 'path';
import dotenv from 'dotenv';

import { Ledger } from './src/server/ledger';
import { createLedgerRouter } from './src/server/ledgerRoutes';
import {
  SessionManager,
  createAuthRouter,
  requireSession,
  sessionMiddleware,
  type AuthedRequest,
} from './src/server/auth';
import { createChatRouter } from './src/server/chatRoutes';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const dataDir = process.env.MICHAEL_ANGELO_DATA_DIR || path.join(process.cwd(), 'data');
  const dbPath = path.join(dataDir, 'ledger.db');

  app.use(express.json({ limit: '1mb' }));

  const sessions = new SessionManager();
  const ledger = new Ledger(dbPath);

  app.use(sessionMiddleware(sessions));

  app.get('/api/health', (_req, res) => {
    const integrity = ledger.verify();
    res.json({
      status: 'ok',
      ledgerEvents: integrity.checkedEvents,
      ledgerIntegrity: integrity.valid,
      headHash: integrity.headHash,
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
  app.use('/api/ledger', createLedgerRouter(ledger));

  // Unknown /api routes must answer as JSON rather than fall through to the SPA.
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Nieznany endpoint API' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    console.log(`Ledger: ${dbPath} — ${ledger.count()} events (SQLite WAL, SHA-256 chain)`);
  });
}

startServer();
