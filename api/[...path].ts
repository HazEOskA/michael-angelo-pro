/**
 * Vercel serverless entry point.
 *
 * Vercel does not run `server.ts` — it builds the SPA and serves `dist/` as
 * static files, which is why every `/api/*` request returned 404 on the deployed
 * site. This catch-all function handles the whole `/api` namespace with the same
 * Express app the standalone server uses.
 *
 * A catch-all file (rather than a rewrite to a single `api/index`) is deliberate:
 * filesystem routing keeps the original request path in `req.url`, which is what
 * Express needs in order to match `/api/auth/guest` and friends.
 *
 * The app is created once per instance, so warm invocations reuse the open
 * database handle instead of reopening it on every request.
 */

import { createApp } from '../src/server/app';

const { app } = createApp();

export default app;
