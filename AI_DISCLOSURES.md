# AI Disclosures

Sanctum is human-directed software built with AI-assisted development tools. The human maintainer
owns the product decisions, SSH access-management domain rules, architecture, security boundaries,
and final release judgment. AI assistance is used to reduce the time spent on routine execution,
not to replace human responsibility for the parts of the application that require access-control
reasoning, systems knowledge, or risk judgment.

This document describes responsibility and decision ownership. It is not a line-by-line authorship
ledger: AI tools may generate, transform, or suggest code inside a human-owned area, but the human
maintainer defines the behavior, reviews the result, and remains accountable for accepting it.

## Human responsibility

The human maintainer is responsible for the following parts of the project.

### Product direction and domain interpretation

- Choosing which SSH access-management problems Sanctum should solve and which features belong in a
  self-hosted control plane.
- Translating access-control requirements into product rules: team membership, key ownership,
  project and environment scoping, provisioning semantics, and heartbeat liveness.
- Deciding what a provisioning script may do on a target machine and what must remain explicit
  operator responsibility.

### Complex functional areas

The human maintainer owns the design, invariants, acceptance criteria, and final review for the
functional core, including:

- `server/core/models.py` and related serializers/views: the team, member, SSH key, project,
  environment, and server domain model and its integrity rules.
- `server/core/provision.py` and `server/core/linux_groups.py`: provisioning script generation,
  token semantics, and the desired-state rules applied to target machines.
- `server/core/member_access.py` and `server/core/environment_policy.py`: who may reach which
  environment, and the pluggable policy boundaries (`SANCTUM_ENVIRONMENT_POLICY`).
- Authentication, permissions, and tenancy boundaries across the API.
- Heartbeat and liveness semantics for managed servers.

AI tools may assist with implementation inside these files, but they do not independently define
the rules above. The human maintainer decides the intended behavior, resolves ambiguity, evaluates
tradeoffs, and accepts or rejects the implementation.

### Privacy, security, and architecture

- Establishing the self-hosted trust model: no agent on target servers, provisioning via tokens
  over HTTPS, secrets kept outside the repository.
- Defining validation, permission, and failure-handling requirements around keys, tokens, and
  provisioning.
- Deciding to separate the open-source core from the hosted SaaS wrapper. The human chose the trust
  boundary and the requirement that billing, OAuth, and private hosted operations stay out of this
  repository.

### User experience, quality bar, and release approval

- Defining dashboard workflows, labels, empty states, and error behavior.
- Reviewing all code changes. Code review is performed by the human maintainer for every change,
  whether the change was written by a human or with AI assistance.
- Reviewing builds and tests, deciding when the application is ready, and approving releases.

## AI-assisted execution

AI assistance is used primarily for repeatable, mechanical, or high-volume work performed within
human-defined constraints.

### Routine implementation

- Scaffolding routes, components, serializers, request handlers, and repetitive data-access code
  from an established pattern.
- Applying mechanical refactors, import updates, naming changes, and syntax formatting across
  files.
- Drafting routine UI states and connective plumbing around already-decided product behavior.
- Executing routine portions of the open-source/SaaS separation under human-defined boundaries.

### Testing and QA support

- Expanding test matrices, fixtures, and regression cases from human-defined invariants.
- Running automated tests and production builds, collecting failures, and narrowing likely causes.
- Checking repeated edge cases such as permission denials, malformed payloads, and token misuse.

Passing automation is evidence, not final authority. The human maintainer decides whether the test
models the intended behavior and whether the behavior is correct for the product.

### Documentation and maintenance

- Drafting and restructuring documentation from confirmed project behavior.
- Producing checklists, release notes, and other repetitive maintenance material.

## Execution layers

Work follows a human-controlled sequence:

1. **Human intent:** the maintainer defines the operator problem, constraints, and expected
   outcome.
2. **Human functional design:** access-control rules, invariants, security boundaries, and
   acceptance criteria are established before routine implementation is delegated.
3. **AI-assisted execution:** AI tools may scaffold, implement repetitive code, perform mechanical
   changes, draft tests, or propose a solution inside those boundaries.
4. **Automated verification:** tests, builds, and focused diagnostics exercise the implementation.
5. **Human review:** the maintainer reviews every change for behavior, security, domain
   correctness, and usability.
6. **Human release decision:** only the maintainer accepts the change and decides whether it ships.

When a task moves from routine execution into access control, provisioning, privacy, security, or
architecture, responsibility returns to the human decision layer. AI output is treated as a
proposal until it has been reviewed and accepted.

## Runtime boundary

AI assistance is part of the development process, not a runtime feature of Sanctum. The application
contains no AI model and makes no calls to AI services. Access decisions, provisioning scripts, and
heartbeat handling are produced by deterministic application code. SSH keys, tokens, and server
inventory are never sent to an AI service in order for Sanctum to operate.

---

*Owner: Craft & Logic. Last reviewed: 2026-12-10.*
