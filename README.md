# Michael Angelo Agent Kernel — Durable Runtime v0.3 & Atelier Live v0.4

Evidence-First Autonomous Agent Runtime with Code Da Vinci Vitruvian Man, 7 Safety Gates, Cortex Model Fabric, Durable Scheduler, Hermes Subprocess Isolation, and Atelier Live Observability Engine.

## Quick Start
```bash
# 1. Core API Server (Port 8000)
.venv/bin/michael-angelo serve --host 127.0.0.1 --port 8000 --data-dir ./data

# 2. Durable Daemon Loop
.venv/bin/michael-angelo daemon --data-dir ./data --worker-count 2 --scheduler-interval 5

# 3. Atelier Telemetry Gateway (Port 8001)
.venv/bin/michael-angelo atelier-gateway --host 127.0.0.1 --port 8001 --data-dir ./data

# 4. Control Dashboard (Port 5173 / Port 3000)
cd dashboard && npm run dev -- --host 127.0.0.1 --port 5173

# 5. Atelier Live Workspace (Port 5174 / Integrated View)
cd atelier && npm run dev -- --host 127.0.0.1 --port 5174
```

## Features
- **Code Da Vinci (SOUL.MD)**: Vitruvian Man body-part mapping to 7 Safety Gates.
- **Durable Mission Runtime**: SQLite WAL state machine, leases, recovery, and HARAKIRI emergency killswitch.
- **Cortex Model Fabric**: Multi-provider fail-closed routing (Hugging Face, NVIDIA NIM, OpenAI).
- **Atelier Live v0.4**: Real-time agent hierarchy tree, live dependency task graph, terminal streaming, browser frame telemetry, file diff viewer, operator takeover protocol, replay engine, and secret redaction boundary.
