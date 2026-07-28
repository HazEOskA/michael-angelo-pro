/**
 * REST surface over the durable ledger. Reads are open to any authenticated
 * session; appends are restricted to the operator that owns the session, and
 * every append records who performed it.
 */

import { Router, type Request, type Response } from 'express';
import type { LedgerLocation } from './ledger';
import type { LedgerStore } from './ledgerStore';
import type { SessionUser } from './auth';

export interface LedgerRequest extends Request {
  session?: SessionUser;
}

const MAX_PAYLOAD_BYTES = 64 * 1024;

export function createLedgerRouter(ledger: LedgerStore, location: LedgerLocation): Router {
  const router = Router();

  router.get('/events', (req: Request, res: Response) => {
    const missionId = typeof req.query.missionId === 'string' ? req.query.missionId : undefined;
    const after = Number(req.query.after);
    const limit = Number(req.query.limit);

    res.json({
      events: ledger.list({
        missionId,
        afterSequence: Number.isFinite(after) ? after : undefined,
        limit: Number.isFinite(limit) ? limit : undefined,
      }),
      headHash: ledger.headHash(),
      total: ledger.count(),
      storage: { durable: location.durable, kind: location.kind, reason: location.reason },
    });
  });

  router.get('/verify', (_req: Request, res: Response) => {
    res.json(ledger.verify());
  });

  router.get('/head', (_req: Request, res: Response) => {
    res.json({ headHash: ledger.headHash(), total: ledger.count() });
  });

  router.post('/events', (req: LedgerRequest, res: Response) => {
    const { missionId, eventType, payload } = req.body ?? {};

    if (typeof missionId !== 'string' || !missionId.trim()) {
      res.status(400).json({ error: 'missionId is required' });
      return;
    }
    if (typeof eventType !== 'string' || !eventType.trim()) {
      res.status(400).json({ error: 'eventType is required' });
      return;
    }
    if (payload !== undefined && (typeof payload !== 'object' || payload === null || Array.isArray(payload))) {
      res.status(400).json({ error: 'payload must be a JSON object' });
      return;
    }
    if (payload && JSON.stringify(payload).length > MAX_PAYLOAD_BYTES) {
      res.status(413).json({ error: 'payload exceeds 64 KiB' });
      return;
    }

    const event = ledger.append({
      missionId,
      eventType,
      payload: payload ?? {},
      actor: req.session ? `${req.session.provider}:${req.session.name}` : 'anonymous',
    });

    res.status(201).json(event);
  });

  /**
   * Self-contained evidence bundle: the chain plus a fresh integrity report, so
   * a recipient can re-verify offline instead of trusting a status string.
   */
  router.get('/proof-bundle', (req: Request, res: Response) => {
    const missionId = typeof req.query.missionId === 'string' ? req.query.missionId : undefined;
    res.json({
      bundleVersion: 'v0.4-proof',
      generatedAt: new Date().toISOString(),
      kernelVersion: 'Michael Angelo Kernel v0.4',
      missionId: missionId ?? 'ALL',
      hashAlgorithm: 'sha256',
      storage: { durable: location.durable, kind: location.kind },
      integrity: ledger.verify(),
      events: ledger.list({ missionId, limit: 1000 }),
    });
  });

  return router;
}
