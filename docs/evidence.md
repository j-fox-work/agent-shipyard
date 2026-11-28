# Evidence and release status

[Return to overview](../README.md)

## Verified public launch

The [public launch](https://github.com/j-fox-work/agent-shipyard/commit/c2fe7496900e0cc9033f5949bb5619a157a80d37) received separate nonauthor AI review and passed its [exact-revision GitHub Actions run](https://github.com/j-fox-work/agent-shipyard/actions/runs/46164404475). GitHub ran all 13 fixture tests and verified one simulated effect without a resend. See the [releases](https://github.com/j-fox-work/agent-shipyard/releases) for later revision-specific evidence. The logo and preview were AI-generated for this project, and the replay visualization reproduces the executable's actual output.

## Original illustrative candidate and retained evidence

| Check | Observed status |
| --- | --- |
| Author verification runtime | Hosted isolated sandbox, Node.js v22.16.0 |
| `node --test tests/replay.test.mjs` | 13/13 tests passed, exit 0 |
| `node demo/run.mjs` | VERIFIED; one simulated effect, retry blocked, no resend; exit 0 |
| Inputs and effects | Synthetic, in memory; no external model or network calls |
| Separate private-use review | Passed for the original 11-file candidate; hosted GitHub readback, Node.js v24.22.3, 13/13 tests and demo |
| GitHub CI | Assess the actual Actions run for the release revision; prior hosted tests are not CI |
| License and rights | MIT for this isolated portfolio; owner confirmed release rights. Final release attestation is separate |

The initial 11 deterministic cases were written before the replay implementation. Author review then strengthened active-checkpoint restoration to hold automatically; added coverage for direct restart refusal, stale-snapshot deduplication in the shared fake ledger and input checkpoint preservation. The final suite comprises 13 tests. Identity/time variations were predefined by the author, not a blind independent holdout. These historical results apply to the original illustrative source and tests, not to a general production controller. The release preparation preserves those executable files and tests byte for byte.

## Historical evidence

The case studies report separate historical observations from an actual delegated nonproduction experiment and an independently reviewed, installed product feature. These are not measured results of the fixture replay. No comparable cohort establishes general AI quality, productivity, cost savings or platform-wide safety. Private source, runtime identifiers and raw evidence are intentionally not included.

## Release

Release acceptance requires reviewed content and history, a specific candidate commit, actual CI evidence and a separate publication decision. The CI design uses manual invocation and the documented Node commands, with no automatic push, pull request or scheduled triggers. Judge CI from the provider run tied to the exact commit, not from the historical tests above. A passing fixture replay does not establish authenticated or durable recovery, general model quality or cost savings.
