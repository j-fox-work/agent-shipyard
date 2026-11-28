<h1><img src="assets/brand-lockup.png" width="640" alt="Agent Shipyard. Approval and release controls for AI-assisted development."></h1>

**Build, orchestrate, validate and ship with AI agents.**

Agent Shipyard is an open-source playbook for AI-assisted software delivery. It gives engineering leads, product owners, and developers a practical way to grant scoped human approval, require independent QA, recover from an uncertain outcome, and record what actually shipped.

| Start here | Take away |
| --- | --- |
| [Run the synthetic replay](#quickstart) | See a review finding get corrected, then reconcile a lost acknowledgment without issuing a duplicate effect. |
| [Copy the templates](templates/README.md) | Put scope, approval, readiness, exact-revision review, release, and recovery into your next task handoff. |
| [Inspect the architecture](docs/architecture.md) | See how the agentic SDLC separates authoring, independent review, release authorization, and operational evidence. |
| [Review the evidence](docs/evidence.md) | See what the tests and historical case studies actually establish. |

## Quickstart

Requires Node.js 22 or later and a copy of this repository. The replay and tests require no dependency install, credentials, model calls, or network services.

```sh
git clone https://github.com/j-fox-work/agent-shipyard.git
cd agent-shipyard
node demo/run.mjs
node --test tests/replay.test.mjs
```

![Actual synthetic replay output. A review finds a defect, a corrected candidate passes review, and a retry is blocked after an acknowledgment is lost. The original receipt is reconciled, leaving one simulated effect.](assets/replay.png)

[Read the terminal transcript](demo/trace.txt) · [Walk through the replay](demo/README.md)

Expected result: `VERIFIED` with **one simulated effect and no resend**. The 13 tests exercise approval scope and expiry, separate review, stale state, checkpoint restoration, receipt matching, and deduplication within the fixture.

## Use it on a real delivery task

1. Fill in the [task and approval packet](templates/task-and-approval.md) before assigning an agent.
2. Give a separate reviewer the [revision, test results, and acceptance criteria](templates/independent-qa.md).
3. Use the [release and recovery record](templates/release-and-recovery.md) to preserve effect identity, record native readback, and stop a duplicate attempt.
4. Close the task with [observed outcomes and remaining uncertainty](templates/evidence-and-closeout.md).

The [worked example](templates/worked-example.md) applies those records to the synthetic replay. The [delivery controls](docs/delivery-controls.md) and [two historical case studies](docs/case-studies.md) give context for teams designing their own agent orchestration.

## Scope and authorship

This is an independent professional portfolio and a nonproduction reference. The executable demo has no live agent, real financial effect, durable datastore, or authenticated authorization service. Its in-memory simulation cannot establish production reliability, general model quality, productivity gains, or cost savings.

I set product direction, scope, acceptance criteria, and approval boundaries, and reviewed delivered outcomes. AI assisted implementation, documentation, and visual design. The replay was AI-authored. The [evidence record](docs/evidence.md) distinguishes offline tests, native CI, separate AI review, and historical observations.

[Contribute](CONTRIBUTING.md) · [Report a security concern](SECURITY.md) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE)

If Agent Shipyard helps you, a GitHub star is welcome.
