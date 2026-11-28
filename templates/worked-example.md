# Worked example: a lost acknowledgment

This example uses the [synthetic workflow replay](../demo/README.md). All approvals, reviewer labels, timestamps, receipts, and effects below are fixtures.

| Record | Filled example |
| --- | --- |
| [Task and approval](task-and-approval.md) | Resolve the single fake reconciliation exception during the fixture approval window. The approved target is the in-memory fake ledger and the only approved effect is the named fixture operation. Release endpoint is local replay. |
| [Independent QA](independent-qa.md) | A simulated reviewer catches the first defect. The corrected candidate is resubmitted and a reviewer distinct from the simulated authors accepts that candidate. No issue-free review is inferred for any other candidate. |
| [Release and recovery](release-and-recovery.md) | Reserve one intent. The fake ledger issues one effect, but the acknowledgment is lost. Restore the checkpoint to UNKNOWN, preserve the effect identity, and reject the attempted resend. A matching simulated receipt confirms the original effect. |
| [Evidence and closeout](evidence-and-closeout.md) | Native production impact is outside scope. The terminal transcript shows VERIFIED with one fake effect and no resend. The fixture suite checks related hold and recovery boundaries. |

Try `node demo/run.mjs` from the repository root and compare each state with the [actual trace](../demo/trace.txt).
