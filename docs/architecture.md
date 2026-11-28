# Architecture and responsibilities

[Return to overview](../README.md)

A human product owner defines the outcome, constraints and consequential approvals. A coordinator admits a finite task and records its readiness decision. A development worker produces a tested candidate. A separate nonauthor reviewer returns an exact-revision disposition; findings return to the original author. Release and product acceptance occur only at the approved endpoint. Durable evidence identifies the task, scope, source, verified result, limitations and next safe action.

```mermaid
flowchart TD
    O["Owner approval"] --> C["Scope and readiness"]
    C --> D["Build and test"]
    D --> Q{"Independent QA"}
    Q -->|Findings| D
    Q -->|Accepted revision| A{"Approved endpoint"}
    A -->|Source only| S["Record source acceptance"]
    A -->|Release authorized| R["Release and verify"]
    R -->|Verified| U["Record observed outcome"]
    C -->|Missing prerequisite| H["Hold affected work"]
    R -->|Uncertain effect| H
    H --> K["Reconcile the original effect"]
```

Review findings return to the author. Approval limits the endpoint. If a provider effect is uncertain, stop further writes and verify the original effect before resuming.

The historical private work combines procedural coordination, a nonproduction session-controller prototype and separate project-owned delivery infrastructure. Its controller advances eligibility and uses revision-checked state; it does not provide a universal installed worker driver. Demonstrated modes include continuing through a finite set of preapproved tasks, stopping at a milestone and stopping after one accepted improvement. The historical case studies distinguish actual delegated execution from an installed feature.

## State and recovery contract

The design uses immutable scope and expiry, task/claim and worker identity, source and review pins, active intent, revision, evidence and next action. Actual durable storage requires an atomic compare-and-swap against the current record. Record intent before attempting an effect. If acknowledgment or readback is uncertain, preserve the original identity and hold affected work; reconcile that same effect before any permitted continuation. A completed task does not itself prove a successful effect, and a new session does not renew authority.

The executable illustration models a narrow subset with synthetic approvals, candidate labels, reviewer identities, clocks and an in-memory ledger. It compares revisions against the supplied checkpoint, models persist-before-effect sequencing and serializes state. It does **not** implement durable storage, distributed CAS, authenticated receipts or real agent dispatch. A real adapter requires authenticated identity, target restrictions, least privilege and independent verification.

## Continuity

A model-readable task packet preserves the objective, exclusions, scope/authority, owner, acceptance criteria, source and evidence pins, active or uncertain identities, limitations and next permitted step. Source and native provider receipts remain authoritative. Portable records do not establish cross-model execution or confer authority.
