# THREAT MODEL v0.4 — Atelier Live & Telemetry Isolation

## Threat Boundaries
1. **Telemetry Injection & Spoofing**:
   - Mitigation: Telemetry events require `event_hash` verification against predecessor hash. Untrusted worker output cannot fabricate root ledger entries.
2. **Secret Leakage in Telemetry Stream**:
   - Mitigation: Mandatory `redaction.ts`/`redaction.py` layer masks API keys, bearer tokens, headers, and secrets before persisting to event store or publishing via WebSockets.
3. **Control Overreach via Observability**:
   - Mitigation: Atelier Live cannot mutate SQLite state directly. All operator commands (`PAUSE`, `TAKEOVER`, `HARAKIRI`) are dispatched via authenticated Core API endpoints and evaluated against 7 Safety Gates.
4. **Denial of Service via Heavy Streaming**:
   - Mitigation: Frame rate throttling (1 fps active, 1/5s idle), chunk size caps on terminal output, and virtualized list rendering prevent memory exhaustion.
