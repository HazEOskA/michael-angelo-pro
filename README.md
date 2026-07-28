# Michael Angelo Pro — Atelier Studio v0.4

Operator console for an evidence-first agent runtime: a React dashboard and an
Express kernel that keeps an append-only, hash-chained ledger of what happened.

## Quick start

```bash
npm install
cp .env.example .env      # set SESSION_SECRET; the rest is optional
npm run dev               # http://localhost:3000
```

`npm run dev` serves the API and the dashboard from a single process, with Vite
in middleware mode for hot reloading.

Production:

```bash
npm run build             # builds the SPA and bundles the server to dist/
npm start
```

Containers:

```bash
echo "SESSION_SECRET=$(openssl rand -hex 32)" > .env
make docker-build && make docker-up      # http://127.0.0.1:3000
```

The ledger lives on the `ledger-data` volume, so the hash chain survives
container replacement.

### Vercel

Vercel builds the SPA and serves `dist/` statically — it does not run
`server.ts`. Without the configuration in this repository every `/api/*` request
returns 404 and sign-in fails. Two files make it work:

- `api/[...path].ts` — a catch-all serverless function that hands the whole
  `/api` namespace to the same Express app the standalone server uses.
- `vercel.json` — build command, output directory, and an SPA fallback rewrite
  that deliberately excludes `/api/`.

**Set `SESSION_SECRET` in the Vercel project's environment variables.** Without
it each instance signs sessions with its own throwaway key, so a login handled by
one instance is rejected by the next; the login screen warns when the server
reports an unstable key.

The ledger is *not* durable on Vercel. The project filesystem is read-only and
only the instance's temp directory accepts writes, so the chain is per-instance
and disappears with it. The ledger panel says so rather than presenting the
chain as evidence. For a durable ledger, run the container image with the
`ledger-data` volume (or any host with a writable disk) and point
`MICHAEL_ANGELO_DATA_DIR` at it.

## Configuration

| Variable | Required | Effect |
| --- | --- | --- |
| `SESSION_SECRET` | in production | HMAC key for session cookies. Without it an ephemeral key is generated per process: sessions die on restart and break outright across serverless instances. |
| `GEMINI_API_KEY` | no | Enables the Gemini-backed agent chat. Without it the server answers from a local engine and labels the reply as such. |
| `GEMINI_MODEL` | no | Defaults to `gemini-3.6-flash`. |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | no | Enables GitHub sign-in. When absent the GitHub button is shown as unavailable. |
| `GITHUB_REDIRECT_URI` | no | Defaults to `<origin>/api/auth/github/callback`. |
| `MICHAEL_ANGELO_DATA_DIR` | no | Where `ledger.db` is written. Defaults to `./data`. |
| `PORT` | no | Defaults to 3000. |

## What is real, and what is a simulation

The dashboard is an operator console over a small real kernel, wrapped in a much
larger visual simulation. The distinction matters when reading the screens:

**Backed by real code**

- **Ledger** — SQLite in WAL mode when a writable data directory exists.
  `/api/health` and the ledger panel report whether the location is durable, and
  the store falls back to a temp directory (and then to memory) rather than
  failing, so a read-only host degrades visibly instead of silently. Each event's SHA-256 digest is computed by
  `node:crypto` over a canonical serialisation of the event plus its
  predecessor's hash. `Refresh & verify` re-walks the entire chain and
  recomputes every digest, so a row edited directly in the database is reported
  as a break at that sequence. Mission creation, state transitions and HARAKIRI
  append real rows.
- **Sessions** — HMAC-SHA256 signed, httpOnly, SameSite=Lax cookies issued and
  verified server-side, 12h TTL. GitHub OAuth is the real authorization-code
  flow with one-time CSRF state. Ledger writes require a session.
- **Agent chat** — a real Gemini call when a key is configured; otherwise a
  local canned engine. The badge in the chat header says which one answered.
- **Redaction boundary** — `src/atelier/redaction.ts` masks bearer tokens, keyed
  secrets, JWTs and provider-prefixed keys before payloads reach the event store.

**Simulation, not instrumentation**

The Atelier Live workspace (agent tree, terminal stream, browser frames, file
diffs, takeover protocol, replay engine, runtime metrics), the Safety Gates
widget, the leaderboard, the Cortex fabric and the Obsidian vault view are
driven by in-browser fixtures and timers. No subprocess is spawned, no browser
is driven, no file is written. They demonstrate the intended observability
surface; they do not observe anything.

## Layout

```
server.ts              standalone entry: Vite middleware / static dist + listen
api/[...path].ts       Vercel serverless entry for the same Express app
vercel.json            Vercel build, SPA fallback, API routing
src/server/app.ts      shared Express factory used by both entry points
src/server/            ledger (SQLite WAL + SHA-256), auth (sessions, OAuth), chat
src/api/client.ts      typed browser client for the API
src/components/        dashboard UI
src/components/atelier/ Atelier Live workspace (simulation)
src/atelier/           event store, replay engine, redaction boundary
src/context/           i18n provider and translation catalogue
tools/replay.py        Python reference implementation of the replay engine
```

## API

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | `/api/health` | Status plus a live integrity check. |
| `GET` | `/api/auth/providers` | Which sign-in methods the server can actually perform. |
| `GET` | `/api/auth/me` | Current session, or `null`. |
| `POST` | `/api/auth/guest` | Issues a guest session. |
| `POST` | `/api/auth/logout` | Clears the cookie. |
| `GET` | `/api/auth/github/start` → `/callback` | OAuth authorization-code flow. |
| `GET` | `/api/ledger/events` | Chain, filterable by `missionId`, `after`, `limit`. |
| `POST` | `/api/ledger/events` | Appends an event. Requires a session. |
| `GET` | `/api/ledger/verify` | Re-walks and recomputes the whole chain. |
| `GET` | `/api/ledger/proof-bundle` | Chain plus a fresh integrity report. |
| `POST` | `/api/chat` | Agent chat. |

## Development

```bash
npm run lint    # tsc --noEmit, strict
npm test        # node:test — ledger chain, WAL, tamper detection, redaction
make test       # both
```

TypeScript runs with `strict`, `noUnusedLocals`, `noUnusedParameters` and
`noFallthroughCasesInSwitch`.

## Interface languages

Polish, English, German, Turkish, French and Dutch. Polish is the reference
locale: translation keys are derived from it, so a key missing from another
language is a compile error. Coverage is complete for the login gate, the
navigation, the dashboard cards, the ledger panel and the agent chat. The deeper
Atelier Live panels are still Polish-only.
