import path from 'path';
import dotenv from 'dotenv';

import { createApp } from './src/server/app';

dotenv.config();

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;
  const { app, ledger, location } = createApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use((await import('express')).default.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    console.log(
      `Ledger: ${location.path} — ${ledger.count()} events, ` +
        `${location.durable ? 'durable (SQLite WAL)' : `EPHEMERAL (${location.kind})`}`
    );
    if (location.reason) console.warn(`[ledger] ${location.reason}`);
  });
}

startServer();
