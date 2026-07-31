# 01 — Vision

## Introduction

Workspace exists to answer a specific failure of remote work: video-call-based collaboration tools turned the workplace into a series of scheduled, isolated rectangles. You either are in a meeting or you are not reachable. There is no equivalent of glancing across an office, noticing someone is free, and walking over. Workspace rebuilds that affordance as a literal 2D space with server-authoritative movement, proximity voice, and lightweight social signals (screen peek, sitting, broadcasting).

This document defines what Workspace is, what it deliberately is not, and the criteria by which a feature is judged to belong in the product.

## Goals

- Make spontaneous, low-friction interaction the default mode of collaboration, with scheduled meetings as the exception rather than the rule.
- Make physical metaphors (walking, proximity, sitting, peeking) carry real product meaning instead of being decorative skin over a conventional video-call grid.
- Keep the simulation — not the UI — as the primary surface area of the product. Chrome should recede; the office should not.
- Support the specific MVP scale (20–30 concurrent users, single floor) without architecting in complexity the team cannot validate yet.

## Non-Goals (explicit)

- Workspace is **not** a Discord/Slack replacement for asynchronous text communication. Persistent channels, threads, and search are out of scope for the MVP and may never be a focus.
- Workspace is **not** a Gather clone with a wider feature checklist. Feature parity with Gather is not a target; the bar is whether a feature reinforces "this feels like working in a real office."
- Workspace is **not** attempting enterprise governance features (SSO federation, compliance retention, admin audit trails) in the MVP. These are deferred — see `15-future-features.md`.
- Workspace does not attempt to simulate a fully physics-driven world. Movement is grid/nav-mesh constrained pathing, not free-form physics with collision response between bodies in the general case.

## Responsibilities of This Document

This document is the tie-breaker when two architecture decisions appear to conflict on product grounds. Any feature proposal should be evaluated against the goals and non-goals above before an ADR is written.

## Product Pillars

1. **Spatial presence is the interface.** Knowing where a colleague is, and being able to approach them, replaces "are you free?" messages.
2. **Voice emerges from proximity, not from a join action.** A user does not "start a call" — they walk near someone and are audible to them, within configured radii.
3. **Screens are peeked at, not joined.** Screen sharing is ambient and permissioned, modeled as a spatial interaction rather than a separate app window.
4. **The world is authoritative.** What the server believes about positions, audibility, and permissions is what is true. Clients render a prediction of that truth, not their own version of it.

## Design Decisions

- The MVP intentionally targets a **single workspace, single floor**. Multi-floor and multi-workspace navigation introduces routing, cross-floor voice boundary, and UI complexity that would dilute focus on getting the core "walk and talk" loop right. See `14-implementation-roadmap.md`.
- Desk sitting and screen peek are included in MVP scope, against the temptation to cut them as "nice to have," because they are the two features that most differentiate Workspace from a generic multiplayer space — without them the product degrades into a walking-avatar chat app.

## Tradeoffs

| Decision | Benefit | Cost |
|---|---|---|
| Single floor MVP | Faster path to validating core loop | Cannot test multi-team/multi-department dynamics early |
| No async chat/threads | Forces commitment to spatial-first thesis | Some teams will want a Slack-equivalent immediately |
| No physics simulation | Predictable, server-cheap movement | Less emergent/organic feel than full physics |

## Future Improvements

- Multi-floor workspaces with elevators/stairs as spatial transition metaphors (see `15-future-features.md`).
- Cross-workspace visiting (e.g., partner companies sharing a floor for a joint event).
- Persistent world artifacts (whiteboards, sticky notes) bridging the spatial-only philosophy with light async collaboration.

## Risks

- Risk that users default back to scheduling meetings out of habit, undermining the "spontaneous interaction" thesis — mitigated by making broadcast and proximity voice as frictionless as possible (`07-voice-system.md`).
- Risk that screen peek is perceived as surveillance rather than collaboration — mitigated by permission-gating in `11-security.md`.

## References

- `02-product-philosophy.md` for the fixed principles this vision implies.
- `14-implementation-roadmap.md` for how this vision is sequenced into delivery.
- `15-future-features.md` for scope explicitly deferred from this vision.
