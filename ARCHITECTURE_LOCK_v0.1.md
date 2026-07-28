# ARCHITECTURE LOCK v0.1 — Protected Baseline & Version Progression
**Status:** LOCKED
**Project:** Michael Angelo Agent Kernel

## System Progression & Locked Deltas
1. **v0.1 Kernel Baseline** — Immutable mission state machine, 7 Safety Gates, Capability Broker, APR Evidence, Pinocchio Verifier, HARAKIRI killswitch.
2. **v0.2 Cortex Model Fabric** — Fail-closed model routing, adapter boundaries (Hugging Face, NVIDIA NIM, OpenAI-compatible), Credential Broker, APR evidence logging.
3. **v0.3 Durable Mission Runtime** — SQLite WAL single-source of truth, scheduler, job leases, retry policies, restart recovery, Hermes worker bridge isolation.
4. **v0.4 Atelier Live Observability** — Independent telemetry gateway, agent hierarchy tree, live dependency task graph, terminal/browser streaming, file diffs, takeover protocol, replay engine, redaction layer.

## Invariant Rules
- Core API & State Machine remain strictly on port 8000.
- Telemetry Gateway operates independently on port 8001.
- No observability failure or UI crash can bypass capability gates or grant unverified authority.
- Every state mutation must append an event to the SHA-256 hash-chained ledger.
