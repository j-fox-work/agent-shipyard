# Release and recovery

Use this record before an authorized external effect. Continue only after readiness and review are current.

```text
Task and stable effect identity:
Exact reviewed revision and target:
Current baseline and concurrency guard:
Release approval and expiry:
Expected effect and native verification query:
Working rollback or safe stop:
Attempt receipt and observed status (NOT ISSUED, VERIFIED, UNKNOWN):
Controls for resumption and who may authorize it:
```

If the effect is **UNKNOWN**, freeze further writes in that scope and keep the original effect identity. Read the provider's current state or look up the original receipt. If it matches the exact target and effect, record the verified result and continue within the current approval. If the provider cannot distinguish an unapplied effect from an unacknowledged one, keep the hold. Retry only when the provider proves that retrying is safe and the same action is still authorized.
