# Enterprise AI Control Plane

**An independent professional portfolio | Enterprise AI delivery and governance**

A reference architecture for governing AI-assisted software delivery: finite human authorization, independently verified changes, recoverable execution and evidence of what actually reached acceptance.

AI-assisted development can generate code quickly. The enterprise challenge is deciding what the system may do, detecting incorrect work before release, preserving accountability through interruptions and demonstrating that the intended result works. This portfolio illustrates those decisions through a risk-based delivery model, historical case studies and a small, executable workflow replay.

**This is a separate, nonproduction portfolio.** It is not an employer system, a fork or mirror of a private operating system, a live agent driver or a dependency of any operational service. All executable inputs and effects are synthetic. The reference replay is original illustrative code, not a copy of private source or history.

## Quickstart

Requires Node.js 22 or later. No installation, dependencies, credentials, model calls or network services are needed.

```sh
node demo/run.mjs
node --test tests/replay.test.mjs
```

The demonstration submits a synthetic exception task, records a simulated nonauthor review finding, accepts a corrected candidate, models a lost acknowledgment and reconciles the original simulated effect without resending it. Expected terminal result: `VERIFIED`, one simulated effect, no resend. The offline tests check the reference behavior, not actual model quality, authenticated identity or production reliability.

## Explore the proof

| Read | Why |
| --- | --- |
| [Architecture](docs/architecture.md) | Responsibilities, state transitions and trust boundaries |
| [Delivery controls](docs/delivery-controls.md) | Risk-based SDLC, authorization, QA and evaluation |
| [Case studies](docs/case-studies.md) | Historical AI-assisted product delivery and bounded agent execution |
| [Workflow replay](demo/README.md) | Reproduction steps, expected states and limitations |
| [Evidence and release status](docs/evidence.md) | Actual candidate checks versus historical proof |
| [Security boundaries](SECURITY.md) | Fixture limitations and responsible reporting |
| [MIT License](LICENSE) | Reuse terms for this portfolio |

## Product ownership and AI assistance

My contribution is product direction, scope and acceptance design, risk and approval decisions, prioritization and review of delivered outcomes. AI-assisted implementation and actual separate AI review are identified as such in the historical cases. The illustrative replay was AI-authored. The original candidate was author-tested and subsequently reviewed by a separate AI reviewer for private portfolio use. This evidence is distinct from final release approval.

The portfolio is licensed under the [MIT License](LICENSE). The license applies to the material in this repository, not to any separate private system, source history, employer assets or excluded data. The historical evidence and fixture tests do not establish production safety or unrestricted agent autonomy. See [verification evidence](docs/evidence.md) for the scope of the checks.
