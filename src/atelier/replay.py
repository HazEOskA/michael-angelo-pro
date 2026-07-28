"""
Atelier Deterministic Replay Engine (Python Reference Implementation)
Constructs event sequences from the event store and defines ReplayManifest
allowing time-travel through past mission events with cryptographic hash-chain verification.
"""

from typing import List, Dict, Any, Optional
from dataclasses import dataclass
import json
import time

@dataclass
class ReplayManifest:
    mission_id: str
    first_sequence: int
    last_sequence: int
    event_count: int
    ledger_checkpoint: str
    integrity_valid: bool
    missing_frames: int
    started_at: str
    completed_at: Optional[str] = None

class ReplayEnginePy:
    def __init__(self, events: List[Dict[str, Any]]):
        self.events = sorted(events, key=lambda e: e.get("sequence", 0))

    def construct_manifest(self, mission_id: str) -> ReplayManifest:
        mission_events = [e for e in self.events if e.get("mission_id") == mission_id]
        if not mission_events:
            return ReplayManifest(
                mission_id=mission_id,
                first_sequence=1,
                last_sequence=1,
                event_count=0,
                ledger_checkpoint="GENESIS",
                integrity_valid=True,
                missing_frames=0,
                started_at=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            )

        # Integrity verification along previous_event_hash chain
        valid = True
        missing = 0
        expected_prev = "GENESIS_0000000000000000000000000000000000000000000000000000000000000000"

        for idx, evt in enumerate(mission_events):
            if idx > 0 and evt.get("previous_event_hash") != expected_prev:
                valid = False
                missing += 1
            expected_prev = evt.get("event_hash", "")

        return ReplayManifest(
            mission_id=mission_id,
            first_sequence=mission_events[0]["sequence"],
            last_sequence=mission_events[-1]["sequence"],
            event_count=len(mission_events),
            ledger_checkpoint=mission_events[-1].get("event_hash", "GENESIS"),
            integrity_valid=valid,
            missing_frames=missing,
            started_at=mission_events[0].get("timestamp", ""),
            completed_at=mission_events[-1].get("timestamp", "")
        )

    def get_frame_at_sequence(self, mission_id: str, sequence: int) -> Optional[Dict[str, Any]]:
        mission_events = [e for e in self.events if e.get("mission_id") == mission_id]
        for evt in mission_events:
            if evt.get("sequence") == sequence:
                return evt
        return None

    def reconstruct_state_snapshot(self, mission_id: str, up_to_sequence: int) -> Dict[str, Any]:
        """Reconstructs state (active agents, tasks, modified files) up to sequence N"""
        subset = [e for e in self.events if e.get("mission_id") == mission_id and e.get("sequence", 0) <= up_to_sequence]
        
        agents_state = {}
        tasks_state = {}
        files_state = {}

        for evt in subset:
            etype = evt.get("event_type", "")
            payload = evt.get("payload", {})
            agent_id = evt.get("agent_id")

            if etype == "agent.started":
                agents_state[agent_id] = "RUNNING"
            elif etype in ("agent.completed", "agent.failed", "agent.harakiri"):
                agents_state[agent_id] = etype.split(".")[1].upper()

            if etype == "task.created":
                task_id = payload.get("task_id")
                if task_id:
                    tasks_state[task_id] = {"title": payload.get("title"), "status": "PENDING"}
            elif etype in ("task.started", "task.completed", "task.failed"):
                task_id = payload.get("task_id")
                if task_id in tasks_state:
                    tasks_state[task_id]["status"] = etype.split(".")[1].upper()

            if etype in ("file.created", "file.modified"):
                path = payload.get("path")
                if path:
                    files_state[path] = payload.get("sha256_after", "modified")

        return {
            "sequence": up_to_sequence,
            "event_count": len(subset),
            "agents": agents_state,
            "tasks": tasks_state,
            "modified_files": list(files_state.keys())
        }
