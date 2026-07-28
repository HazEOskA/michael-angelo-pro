# ARCHITECTURAL DECISIONS (ADR)

## ADR-001: Separation of Control Plane and Observability Plane
- **Decision**: Keep Michael Control Dashboard (Port 5173/3000) and Atelier Live Workspace (Port 5174/Atelier View) separate.
- **Rationale**: Heavy rendering of terminal chunks, browser screenshot frames, and live agent trees must not impact the core dashboard performance or crash the daemon loop.

## ADR-002: SQLite WAL Event Store for Atelier Telemetry
- **Decision**: Use an append-only event store with sequence indexing and hash chaining for telemetry events.
- **Rationale**: Prevents data loss during WebSocket disconnections and enables cursor-based recovery (`after_sequence`) and deterministic mission replays.

## ADR-003: Redaction Boundary Before Event Persistence
- **Decision**: Apply secret redaction before writing to telemetry SQLite or sending WS messages.
- **Rationale**: Ensures evidence bundles and telemetry streams can be inspected safely without exposing credentials or API keys.
