# Contributing to Agent Shipyard

Contributions should make the offline replay, templates, or verification evidence easier to use. Start with a small change and one observable outcome.

## Useful first contributions

- Try the quickstart on your platform and report a specific unclear step, with the Node version and a sanitized terminal excerpt.
- Try one template on a small synthetic task and propose a clearer field or worked example.
- Suggest an accessibility improvement to the architecture diagram or the terminal demo. Include the viewport or assistive technology if relevant.

## Submit a change

1. Search existing issues and pull requests. For a larger change, describe the user problem and scope in an issue before implementation.
2. Keep the illustrated data and effects synthetic. Exclude secrets, personal information, employer material, and private workflow evidence from files, images, logs, and Git history.
3. For changes to executable behavior, run `node --test tests/replay.test.mjs` and `node demo/run.mjs`. For documentation, verify relative links and check renderer output where possible.
4. In the pull request, state what changed, what you verified, and any remaining limitation. Disclose material AI assistance and review the resulting work yourself. Maintainers assess the exact candidate separately for substantive changes.

Be respectful and specific when giving feedback. Use [private reporting](SECURITY.md) for security concerns and the issue templates for nonsensitive defects and proposals.
