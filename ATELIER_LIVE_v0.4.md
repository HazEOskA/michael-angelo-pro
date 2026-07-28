# ATELIER LIVE v0.4 — Real-time Agent Observability Plane
**Status:** LOCKED
**Effect Class:** W1_LOCAL
**Date:** 2026-07-24
**Scope:** Observability plane, agent tree hierarchy, live mission task graph, terminal streaming, browser frame telemetry, file diffs, takeover protocol, replay engine, redaction boundary, and sequence cursors.

## 1. Executive Summary
ATELIER LIVE v0.4 is a dedicated observability application for inspecting Michael Angelo and his autonomous subagents in real time. It operates strictly on the **Observability Plane**, remaining decoupled from the **Control Plane** (Core Dashboard) and **Runtime Kernel**.

Every visual component in ATELIER LIVE is strictly derived from real runtime telemetry events (`AtelierEvent`), SQLite persisted event streams, and verified execution artifacts. No simulated or mock states are permitted in production builds.

## 2. Architecture & Port Separation
The local runtime architecture isolates control, execution, and observability:
- `127.0.0.1:8000` — Core API (Kernel & Mission State Machine)
- `127.0.0.1:8001` — Atelier Telemetry Gateway (Event Store & WebSocket Stream)
- `127.0.0.1:5173` — Michael Control Dashboard (Primary Control Plane)
- `127.0.0.1:5174` / `3000` — Atelier Live Workspace (Observability Plane)

## 3. Telemetry Event Model
All events emitted by the daemon, workers, APR, Pinocchio, and model fabric are structured under the immutable `AtelierEvent` contract:

```json
{
  "event_id": "evt-001928",
  "mission_id": "msn-001",
  "run_id": "run-88219",
  "agent_id": "agent-researcher-01",
  "parent_agent_id": "agent-michael-root",
  "event_type": "terminal.stdout",
  "sequence": 142,
  "timestamp": "2026-07-24T12:00:01.402Z",
  "payload": { "session_id": "term-1", "text": "npm test -- --quiet\n" },
  "evidence_ref": "sha256_8f9103a...",
  "source_ledger_sequence": 42,
  "previous_event_hash": "sha256_e71b...",
  "event_hash": "sha256_a92f...",
  "redaction_applied": true
}
```

### Event Hash Chaining
Every event is linked to its predecessor via `previous_event_hash` and `event_hash = SHA256(sequence + event_id + previous_event_hash + payload)`. Sequence numbers are assigned atomically per mission stream.

## 4. WebSocket Reconnect & Cursor Recovery
The Atelier client tracks the highest verified `sequence` ID. On reconnection:
1. Reconnect with backoff strategy.
2. Transmit `after_sequence` cursor to Gateway.
3. Fetch missing events or perform snapshot recovery if a sequence gap is detected.
4. Display connection status badge: `LIVE`, `RECONNECTING`, `RECOVERING`, `OFFLINE`, `INTEGRITY ERROR`.

## 5. Agent Tree Hierarchy & Task Dependency Graph
- **Agent Tree**: Displays real-time agent hierarchy (Root -> Subagents -> Tool Execution Nodes -> Verification Council).
- **Task Graph**: Dynamic dependency graph for mission goals and subtasks. Task progress is strictly computed from completed subtasks and verified acceptance criteria.

## 6. Terminal, Browser & File Diff Telemetry
- **Terminal**: Real-time stdout/stderr chunk streaming with working directory, exit code, and artifact overflow links.
- **Browser**: Screenshots captured on meaningful changes (1 fps active, 1 frame/5s idle) with frame SHA-256 deduplication and navigation timeline.
- **File Diffs**: Live filesystem change tracking (create, modify, delete) with before/after SHA-256 hashes and unified diff rendering.

## 7. Operator Takeover Protocol
The "TAKE CONTROL" protocol enforces atomic safety:
`NONE` → `REQUESTED` → `PAUSING` → `CHECKPOINTING` → `READY` → `ACTIVE` → `RELEASING`
When control is returned, operator actions are recorded as human intervention evidence in the APR ledger.

## 8. Redaction Boundary
Before persisting to the Atelier event store or publishing via WebSocket, the central Redaction Layer masks sensitive variables:
- Environment keys containing `TOKEN`, `KEY`, `SECRET`, `PASSWORD`, `CREDENTIAL`.
- Bearer tokens, Authorization headers, and private keys.
- Redacted fields are replaced with `[REDACTED_BY_ATELIER]` and log a `stream.redaction` event.

## 9. Performance Budgets
- Terminal visible lines: Max 2,000 lines (virtualized).
- Browser active FPS: 1 frame/sec.
- Browser idle interval: 5 seconds.
- Event retention: Configurable (default 7 days for lightweight events, 24h for heavy binary frames).
- Isolated telemetry crashes fail closed for `observability_required=true` missions without corrupting core WAL.
