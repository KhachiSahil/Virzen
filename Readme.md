# Workspace — Engineering Documentation

Workspace is a server-authoritative, real-time virtual office: a shared 2D space where employees walk, sit at desks, talk over proximity voice, broadcast announcements, and peek at coworkers' screens. The product thesis is that spatial presence — not a grid of video tiles — is what makes remote collaboration feel like working inside a real company.

This repository is the canonical architecture reference for the MVP (single workspace, single floor, ~20–30 concurrent users) and the scaling path beyond it.

## How to read this repo

Start with the philosophy documents, then move into runtime architecture, then into the two domains that define the product: world simulation and voice. Backend and frontend documents describe how those domains are implemented and exposed. Database, security, and deployment documents describe how the system is operated. ADRs record the *why* behind irreversible or expensive-to-reverse decisions; architecture docs describe the *what* and *how* in detail.

## Structure

```
docs/
  architecture/
    01-vision.md                  Product vision and non-goals
    02-product-philosophy.md      Fixed design principles
    03-system-overview.md         End-to-end system map
    04-runtime-architecture.md    Process model, memory ownership, modular monolith
    05-world-simulation.md        Tick loop, movement, pathfinding, AOI, snapshots
    06-networking.md              HTTP/WebSocket/WebRTC, protocol, packet pipeline
    07-voice-system.md            SFU, signaling, broadcast, voice lifecycle
    08-backend-architecture.md    Module boundaries, services, event system
    09-frontend-architecture.md   React/Phaser client architecture
    10-database-design.md         PostgreSQL schema, persistence boundaries
    11-security.md                AuthN/AuthZ, permissions, anti-cheat
    12-deployment.md              Docker, SFU ops, CI/CD, environments
    13-scalability.md             Path from modular monolith to sharded world
    14-implementation-roadmap.md  Build order and milestones
    15-future-features.md         Deferred scope and how it plugs in
    16-open-questions.md          Unresolved decisions and owners
  adr/
    ADR-001 .. ADR-010            Individual binding decisions
```

## Conventions

- **Server is authoritative.** Every document that touches gameplay, voice, or state must be read with this as a constraint, not a suggestion.
- **Events, not calls.** Cross-module communication in the backend is described in terms of emitted/consumed events, never direct service-to-service method calls, except where explicitly called out as a boundary violation under review.
- **Memory vs. persistence.** Any time a document introduces new state, it must classify that state as runtime (in-memory, ephemeral) or persistent (PostgreSQL), per `04-runtime-architecture.md` and `10-database-design.md`.
- **Diagrams are normative.** Where a Mermaid diagram and prose disagree, file a correction — the diagram is assumed to reflect the latest agreed design.

## Related

See `adr/` for the decision log behind the choices encoded here, and `architecture/16-open-questions.md` for what is intentionally still undecided.