# 02 — Product Philosophy

## Introduction

These are the fixed principles for Workspace. They are not aspirational; they are constraints that every architecture document and ADR in this repository must remain consistent with. If a future decision appears to require violating one of these, that is a signal to write an ADR explicitly revisiting the principle, not to quietly drift from it.

## The Principles

### Server authoritative architecture

The server is the single source of truth for world state — positions, voice eligibility, permissions, desk occupancy. Clients never get to assert "I am here" and have that asserted state trusted; they send *intentions*, and the server decides what becomes real. This is the foundation that makes anti-cheat, consistency, and reconciliation possible at all (`ADR-001`).

### Client sends intentions, server owns reality

A client never sends "my new position is (x, y)." It sends `MOVE_REQUEST` describing direction/target. The server's `SimulationEngine` resolves that intention against collision, navigation constraints, and other players, then emits the resulting `WORLD_SNAPSHOT`. This separation is what prevents teleport/speed cheats and keeps every client's view of the world internally consistent.

### Spatial context drives every interaction

Voice eligibility, screen peek availability, desk interactions, and broadcast range are all functions of position. There is no feature in Workspace that ignores where the player physically is in the world. This is what distinguishes the product from a video-call tool with an avatar skin.

### Walking is a first-class interaction

Movement is not cosmetic. It's the primary input loop of the product, on par with what "clicking a button" is in a conventional SaaS app. It must feel responsive (hence client-side prediction) and must never feel arbitrarily blocked without explanation (collision and navigation feedback must be legible).

### Communication should feel effortless

No "join call" button for proximity voice. No modal for screen peek beyond a permission gate. Friction is the enemy of the product's core thesis — every additional click between "I want to talk to a colleague" and actually talking to them undermines the value proposition.

### Voice emerges naturally from proximity

Audibility is a radius-based function of world position, computed by the World Module and consumed as events by the Voice Module. Voice does not own spatial logic and never independently calculates distance — see `ADR-010` on module boundaries.

### Every feature integrates into the office instead of opening separate windows

Screen peek renders inline in the world (e.g., as a preview surface near the sharer's avatar), not as a popup window disconnected from spatial context. This principle should be the first filter applied to any new feature proposal.

### Minimize UI whenever possible

If a feature requires a persistent UI chrome element, that's a design smell worth interrogating. The office *is* the UI.

### The world simulation is the heart of the application

Everything else — voice, screen sharing, permissions — is in service of the simulation, not the other way around. When prioritizing engineering effort, the simulation's correctness and performance take precedence.

### Runtime state lives in memory; persistence only stores long-lived information

`PlayerState` and `VoiceState` are process-memory structures recomputed each session. PostgreSQL stores only what must survive a server restart or be queried outside the live simulation: user accounts, workspace configuration, desk assignments, preferences. See `04-runtime-architecture.md` and `10-database-design.md` for the explicit boundary.

### Modules communicate through events instead of direct dependencies

The World Module never calls into the Voice Module's methods directly, and vice versa. All cross-module communication is via the internal `EventEmitter` bus. This keeps modules independently testable and replaceable (e.g., swapping the SFU adapter) without rippling changes into World.

## Design Decisions

These principles were made fixed (rather than left as guidelines) specifically because early architecture discussions repeatedly proposed shortcuts that would have violated them — e.g., trusting client-reported positions for performance, or having Voice directly query player positions for convenience. Making them fixed removes that recurring debate.

## Tradeoffs

| Principle | Benefit | Cost |
|---|---|---|
| Server authoritative | Cheat-resistant, consistent | Higher server CPU/bandwidth cost than trusting clients |
| Event-driven modules | Decoupled, independently scalable later | Harder to trace a single causal chain than direct calls; requires good event naming discipline |
| In-memory runtime state | Very low latency for the 20Hz loop | State is lost on crash unless explicitly checkpointed; no horizontal scale without sticky sessions in MVP |

## Future Improvements

As the system scales past a single process (`13-scalability.md`), "modules communicate through events" will need to evolve from an in-process EventEmitter to a distributed event bus, while preserving the same logical contract.

## Risks

- Philosophy drift under deadline pressure is the single biggest risk to this document's authority. Any PR that violates a principle here should require an ADR, not a quiet exception.

## References

- `01-vision.md` for the product reasoning behind these constraints.
- `04-runtime-architecture.md`, `08-backend-architecture.md` for where these principles are implemented.
- `ADR-001` through `ADR-010` for the formal decision records tied to specific principles above.
