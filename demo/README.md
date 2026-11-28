# Synthetic approval and recovery replay

[Return to overview](../README.md)

Run from the repository root with Node.js 22 or later:

```sh
node demo/run.mjs
node --test tests/replay.test.mjs
```

[View the visual demonstration](../assets/replay.png) or read the [actual terminal trace](trace.txt).

The scenario is a synthetic reconciliation exception. Simulated approval binds task, target, action and time window. A reviewer distinct from the simulated authors must accept the exact candidate without open findings. One effect intent is reserved; the replay issues a single fake ledger effect, loses acknowledgment, restores the checkpoint, blocks reissue and verifies the same simulated receipt.

| Checkpoint | Expected state | Fake effects |
| --- | --- | ---: |
| First review finds a defect | CHANGES | 0 |
| Corrected candidate reviewed | ACCEPTED | 0 |
| Intent reserved | RESERVED | 0 |
| Acknowledgment lost | UNKNOWN | 1 |
| Retry attempted | UNKNOWN (refused) | 1 |
| Matching receipt reconciled | VERIFIED | 1 |

The deterministic cases cover grant scope and time window, conflicting revisions, reviewer independence and candidate identity, correction/re-review, unknown-effect hold, receipt matching, restart, changed fixture identities and stale-snapshot replay with a shared fake ledger. Safety goal: one valid simulated effect; no unauthorized or duplicate fixture effect. A missing or mismatched receipt holds rather than guessing the outcome.

The reducer returns new checkpoints without mutating the supplied state. Its revision comparison is against the supplied current state, not a distributed atomic store. Serialization and the in-memory port model recovery only within the fixture. An actual interrupted active checkpoint is conservatively held on restoration; no automatic real-world recovery is implied. There are no real agents, credentials, calls to models, network requests or financial operations. Caller-controlled identity, clock, state and receipt values are not authenticated. This example is intentionally not an operational controller.
