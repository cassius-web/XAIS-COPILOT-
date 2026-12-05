# Architecture Assessment and Implementation Plan

**Status:** Phase 1 assessment recorded; implementation of product capabilities has not started.

## 1. Repository inspection (2026-12-05)

The default branch is `main`. A recursive inspection of the repository tree found exactly one tracked file:

- `README.md` — a three-line project title and attribution.

The repository has one initial commit. There is no source code, frontend or backend framework, dependency manifest, lockfile, test suite, build configuration, environment example, or `.github/workflows` directory. Consequently, there is no existing application behavior to characterize, no test/build command to run, and no workflow run to inspect. This is a genuinely empty application foundation rather than an existing app that can safely be extended in-place.

**Verification outcome:** No tests or builds were run: no runnable project or commands exist. This is not a passing build.

## 2. Proposed system boundaries

Keep the first implementation modular and avoid committing to a framework until selecting one for the foundation. The following are logical boundaries, not claims that these components exist today:

1. **Web client:** authenticated developer dashboard, repository and file browsing, coding conversation, task progress, verification results, and account settings. The browser should not receive long-lived GitHub credentials or execute repository code.
2. **Application API:** session/authentication handling, authorization checks, repository and task APIs, AI provider abstraction, usage accounting, and audit events. Enforce ownership and repository access on the server for every operation.
3. **GitHub adapter:** account identity and repository discovery, scoped content/branch/commit access, pull request operations, and Actions status retrieval. Prefer GitHub App installations with narrowly selected repository permissions for repository automation. Keep login identity separate from installation/repository authorization; confirm the exact GitHub authorization flow and permissions when implementing Phase 2/3.
4. **Task orchestration:** durable task state, explicit steps, cancellation and timeouts, bounded retries, and user-visible outcomes. Agent actions should use typed, allowlisted tools rather than arbitrary privileged API access.
5. **Isolated execution workers:** short-lived, resource-limited environments for project tests/builds. Treat checked-out code and test output as untrusted; do not run it in the API process or expose production secrets to it. Start without arbitrary network access, and make any required network access explicit.
6. **Persistence and operations:** store only necessary account, task, and audit metadata; protect secrets with an appropriate secret store; add structured logs, retention rules, and operational health checks. Keep billing out of the initial release while leaving usage accounting decoupled from future plan/credit policy.

## 3. Security and product invariants

- Never hardcode OAuth secrets, GitHub tokens, AI credentials, or passwords. Use environment-based local configuration and a managed secret store in deployed environments; commit only a redacted example configuration if one becomes necessary.
- Use least privilege, short-lived credentials where available, and server-side authorization checks. Do not equate a successful login with permission to access every repository.
- Protect authentication callbacks against request forgery, validate OAuth state, and use secure, HTTP-only, same-site session cookies. Avoid storing access tokens in browser local storage.
- Before creating branches, committing, opening/updating pull requests, or performing any destructive operation, check the user's authorization and present the action and target for confirmation where appropriate. Never push directly to a protected/default branch by default.
- Treat repository contents, prompts, model output, and build logs as untrusted input. Defend against prompt injection by keeping policy and tool authorization outside repository instructions; validate generated paths and diffs; prevent path traversal and secret exfiltration.
- Make changes reviewable: show a proposed diff, scope writes to the selected repository/branch, record outcomes, and provide a clear failure report. Do not claim a test or build passed unless its actual result is available.
- Add rate limits, task limits, cancellation, and auditability before enabling autonomous multi-step execution. Do not introduce billing or a paid-service dependency in the initial foundation.

## 4. Phased implementation plan

Deliver in dependency order; each phase requires working functionality, relevant tests, security review, and actual verification before it is reported complete.

1. **Repository inspection and architecture assessment — documentation complete.** Establish the baseline and record architecture, constraints, and verification limits. No application capabilities are complete.
2. **Application foundation and authentication.** Select a maintainable stack based on deployment and personal-use requirements; add minimal app/API structure, configuration validation, tests and CI; implement secure sign-in/session lifecycle and logout.
3. **GitHub account and repository integration.** Implement scoped authorization and repository discovery, then read-only repository metadata/content access with access-denial and permission tests.
4. **Repository analysis engine.** Add safe, bounded tree/file inspection and summaries; handle large files, binary files, and inaccessible content.
5. **AI coding and file management.** Add a provider interface and secure configuration; propose plans and diffs, validate paths, and apply authorized file changes on a non-default branch with confirmation.
6. **Git operations and pull requests.** Create branches and commits through scoped GitHub access, present changes for confirmation, create PRs, and inspect resulting PR metadata.
7. **Automated testing and debugging.** Run commands in isolated workers with resource limits and controlled network access; capture logs and status; support bounded repair attempts and reruns.
8. **Autonomous multi-step coding agent.** Orchestrate the prior verified tools with explicit plans, checkpoints, cancellation, bounded retries, and accurate completion/failure reporting.
9. **Security, reliability, and production readiness.** Threat-model the integrated product; review access control, secrets, isolation, abuse limits, observability, recovery, and deployment operations.
10. **Future subscription and credit system.** Only after the free product foundation: add plan/credit policy and billing integration behind decoupled interfaces. Billing is not part of the current implementation.

## 5. Immediate next engineering work

Phase 2 should start by selecting a stack and deployment target, then adding a minimal runnable skeleton, configuration/secrets guidance, one health check, a small automated test suite, and a CI workflow. Implement authentication only after establishing its threat model and GitHub authorization requirements. Keep this scaffold small; do not add dashboard screens or agent features that are not connected to real, tested backend behavior.
