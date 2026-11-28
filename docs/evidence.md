# Evidence and release status

[Return to overview](../README.md)

## This candidate

| Check | Observed status |
| --- | --- |
| Runtime | Hosted isolated sandbox, Node.js v22.16.0 |
| `node --test tests/replay.test.mjs` | 13/13 tests passed, exit 0 |
| `node demo/run.mjs` | VERIFIED; one simulated effect, retry blocked, no resend; exit 0 |
| Inputs and effects | Synthetic, in memory; no external model or network calls |
| Independent candidate review | Pending; author verification only |
| GitHub CI | Pending; no workflow run claimed |
| License, IP and full publication clearance | Pending |

The initial 11 deterministic cases were written before the replay implementation. Author review then strengthened active-checkpoint restoration to hold automatically; added coverage for direct restart refusal, stale-snapshot deduplication in the shared fake ledger and input checkpoint preservation. The final suite comprises 13 tests. Identity/time variations were predefined by the author, not a blind independent holdout. These results apply only to this exact illustrative candidate.

## Historical evidence

The case studies report separate historical observations from an actual delegated nonproduction experiment and an independently reviewed, installed product feature. These are not measured results of the fixture replay. No comparable cohort establishes general AI quality, productivity, cost savings or platform-wide safety. Private source, runtime identifiers and raw evidence are intentionally not included.

## Release

This is a private review candidate. The final repository must have clean history, an approved license, a verified exact commit, independently reviewed documentation/code and actual CI results before public release is considered. No automatic workflow is enabled in this staged file set. The planned CI is a bounded, existing-allowance GitHub check running the documented Node commands; authorization and actual execution remain separate.
