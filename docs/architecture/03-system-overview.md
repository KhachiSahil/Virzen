# 03 — System Overview

## Introduction

This document is the single map of the system: every major component, how they connect, and where state lives. Read this before any of the deep-dive documents (`05` through `12`) — those documents assume the topology described here.

## Goals

- Provide one diagram and one narrative that any engineer can use to locate where a given concern (movement, voice, persistence, auth) is implemented.
- Make explicit which components are part of the MVP and which are placeholders for future scale.

## High-Level Architecture

Workspace is a **modular monolith** (`ADR-003`) backend process, a **separate SFU process** for voice media, a **PostgreSQL** database for persistence, and a **React/Phaser** client. There is no microservice mesh in the MVP; module boundaries are enforced in-process via the event system, not via network calls.

```mermaid
flowchart TB
    subgraph Client["Client (React + Phaser)"]
        UI[UI Layer]
        Render[Render Loop / Phaser Scene]
        Net[Networking Layer]
        AudioMgr[Audio Manager]
        InputMgr[Input Manager]
    end

    subgraph Edge["Edge"]
        LB[Reverse Proxy / TLS Termination]
    end

    subgraph Backend["Backend (Modular Monolith, Node.js)"]
        ConnMgr[Connection Manager]
        Auth[Authentication]
        Validation[Validation]
        Router[Router]
        WorldMod[World Module]
        VoiceMod[Voice Module]
        EventBus[(Internal EventEmitter)]
    end

    subgraph Media["Media Plane"]
        SFU[SFU]
    end

    subgraph Data["Persistence"]
        PG[(PostgreSQL)]
    end

    UI --> Render
    InputMgr --> Net
    Render --> Net
    Net <-->|WebSocket| LB
    AudioMgr <-->|WebRTC| LB

    LB --> ConnMgr
    LB --> SFU

    ConnMgr --> Auth --> Validation --> Router
    Router --> WorldMod
    Router --> VoiceMod

    WorldMod <--> EventBus
    VoiceMod <--> EventBus

    VoiceMod --> SFU
    WorldMod --> PG
    VoiceMod --> PG
```

## Component Breakdown

| Component | Responsibility | State Ownership |
|---|---|---|
| Connection Manager | WebSocket lifecycle, session binding | Connection registry (in-memory) |
| Authentication | Verifies JWT on connect and on sensitive actions | None (stateless verification) |
| Validation | Schema/shape checks on inbound packets before routing | None |
| Router | Dispatches validated packets to the correct module | None |
| World Module | Movement, navigation, AOI, simulation tick, snapshots | `PlayerState` (in-memory) |
| Voice Module | Voice session lifecycle, broadcast, SFU signaling | `VoiceState` (in-memory) |
| SFU | Media routing for WebRTC audio | Media sessions (in SFU process) |
| PostgreSQL | Users, workspace config, desks, permissions, preferences | Persistent, durable |
| Client Networking Layer | WebSocket + WebRTC transport, snapshot interpolation | Local predicted state |

## Data Flow (Movement Example)

```mermaid
sequenceDiagram
    participant C as Client
    participant CM as Connection Manager
    participant V as Validation
    participant R as Router
    participant W as World Module
    participant EB as Event Bus
    participant Vo as Voice Module

    C->>CM: MOVE_REQUEST
    CM->>V: validate packet
    V->>R: route
    R->>W: handle MOVE_REQUEST
    Note over W: SimulationEngine resolves intention at next tick
    W->>EB: emit PLAYER_MOVED
    EB-->>Vo: PLAYER_MOVED (AOI recheck)
    W-->>C: WORLD_SNAPSHOT (broadcast to relevant clients)
```

## Design Decisions

- **Single backend process for MVP scale.** At 20–30 concurrent users, network hops between independently deployed services would add latency without adding capability. A modular monolith with strict in-process module boundaries gets the organizational benefits of separation without the operational cost (`ADR-003`).
- **SFU is a separate process from day one.** Unlike World/Voice module separation (which is logical), the SFU is a different *runtime* concern (media routing, often via a native library like mediasoup) and benefits from independent scaling and restart semantics even at MVP scale (`ADR-007`).

## Tradeoffs

| Decision | Benefit | Cost |
|---|---|---|
| Modular monolith | Simple deploy, easy local dev, low latency cross-module | Must scale as one unit until module extraction (`13-scalability.md`) |
| Separate SFU | Independent scaling, isolates media CPU load | Extra operational component to deploy and monitor |

## Future Improvements

See `13-scalability.md` for the path to extracting World and Voice into independently deployable services behind a distributed event bus, and for sharding the world by spatial region.

## Risks

- The modular monolith boundary is only as good as code review discipline; nothing prevents a developer from importing World internals directly into Voice. Linting rules restricting cross-module imports to public interfaces are recommended (tracked in `16-open-questions.md`).

## References

- `04-runtime-architecture.md` for process/memory model detail.
- `06-networking.md` for protocol-level detail on the packet pipeline shown above.
- `08-backend-architecture.md` for module-internal structure.
