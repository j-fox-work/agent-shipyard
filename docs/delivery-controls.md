# Risk-based delivery and governance

[Return to overview](../README.md)

| Gate | Decision and evidence |
| --- | --- |
| G0 | Define user problem, business value and observable outcome; compare reuse with the smallest useful build. |
| G1 | Bound requirements, exclusions, owner, risk and authorized endpoint. |
| G2 | Verify critical dependencies, trust boundaries, failure paths, test plan and readiness. |
| G3 | Implement and record exact tested source, method and results. |
| G4 | Obtain actual independent review of the exact candidate where required; correct and re-review findings. |
| G5 | Validate the materially changed user journey and record product-owner acceptance. |
| G6 | Separately authorize integration and release; verify baseline, staged artifact, rollback, installation and native readback as applicable. |
| G7 | Compare observed outcome with intent, retain incident and operating evidence and trial the smallest justified lesson. |

These are decision points, not permanent agent roles or separate projects. Verification depth scales to risk. Developer self-review and simulated reviewer roles are not independent review. Development completion, source acceptance, integration, installation, native observation and human acceptance are separately evidenced milestones.

## Security and verification

Use finite authorization, least privilege, exact target/action/expiry checks, stable effect identities, conflict-safe revisions and nonauthor review bound to tested source. Treat input and model output as untrusted at the actual effect boundary. Hold after uncertain side effects; retain evidence and rollback for releases. Provider-level controls and authentic identity remain necessary. The fixture replay demonstrates only its own simulated contract. It is not a sandbox or compliance certification.

## Measurement

For a material AI change, predefine a versioned corpus, comparator, expected states, acceptance thresholds and leakage checks. Separate deterministic fixture tests, actual-agent evaluation and installed product verification. Track accepted/eligible outcomes, including failures and unknowns; first-pass QA; rework; unplanned interventions; elapsed time; attributable usage; and unauthorized or duplicate effects where evidence supports them. Unknown measurements remain unknown. Passing tests, earlier defect detection and source integration do not independently prove productivity savings.
