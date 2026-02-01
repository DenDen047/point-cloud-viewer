<!--
Sync Impact Report:
- Version change: 0.0.0 -> 1.0.0 (Initial Ratification)
- List of modified principles:
  - Added: I. Code Quality & Standards
  - Added: II. Testing Strategy
  - Added: III. User Experience Consistency
  - Added: IV. High-Performance 3D
- Added sections: Architecture Constraints, Development Workflow
- Templates requiring updates:
  - .specify/templates/plan-template.md (✅ aligned)
  - .specify/templates/spec-template.md (✅ aligned)
  - .specify/templates/tasks-template.md (✅ aligned)
-->

# Point Cloud Viewer Constitution
<!-- Governance and core principles for the browser-based 3D data viewer project -->

## Core Principles

### I. Code Quality & Standards
<!-- Focused on maintainability, readability, and static analysis -->
Code MUST be written for readability and maintainability first. All code MUST pass strict linting and formatting rules (e.g., Ruff for Python, Prettier/ESLint for JS/TS) before commit. Functions should be small and focused (Single Responsibility Principle). Comments should explain *why*, not *what* or *how*. Dead code and commented-out code MUST be removed. Type hints (Python) and strict typing (TypeScript) are MANDATORY.

### II. Testing Strategy
<!-- Quality assurance through automated testing -->
No feature is complete without accompanying tests. Unit tests MUST cover business logic and edge cases. Integration tests MUST verify component interactions. End-to-End (E2E) tests MUST cover critical user journeys. Flaky tests are treated as failures and must be fixed or removed immediately. Test coverage should aim for high confidence, not just high percentage.

### III. User Experience Consistency
<!-- Ensuring a cohesive and intuitive interface -->
The User Interface MUST remain consistent across the application. Use shared components and agreed-upon design patterns. UI interactions MUST provide immediate feedback (loading states, success/error notifications). The application MUST be responsive and accessible. 3D navigation controls MUST follow standard conventions (e.g., orbit, pan, zoom) unless a specific deviation is justified and documented.

### IV. High-Performance 3D
<!-- Performance requirements for 3D visualization -->
Performance is a feature. The viewer MUST maintain a target of 60 FPS on standard hardware for typical datasets. Data loading MUST be asynchronous and non-blocking (use Workers/WASM where appropriate). Memory leaks (JS heap or GPU memory) are critical bugs and MUST be fixed immediately.

## Architecture Constraints
<!-- Technology stack and architectural boundaries -->

The application MUST be browser-based, utilizing modern Web standards (WebGL/WebGPU). 3D rendering logic should be separated from UI state management. State management MUST be predictable and debuggable.

## Development Workflow
<!-- Process for contributions and quality control -->

1.  **Spec-First**: All non-trivial changes start with a specification and plan.
2.  **Branching**: Use feature branches. `main` is always deployable.
3.  **Code Review**: All changes require code review. Reviewers MUST check for adherence to this Constitution.
4.  **CI/CD**: Tests and linters MUST run automatically on PRs. Breaking the build is forbidden.

## Governance
<!-- Rules for amending this document -->

This Constitution is the supreme law of the project. Deviations from these principles MUST be justified in the implementation plan. Amendments to this Constitution require a PR with explicit rationale and consensus from core maintainers. Versioning follows Semantic Versioning (MAJOR for principle changes, MINOR for additions/clarifications, PATCH for typos).

**Version**: 1.0.0 | **Ratified**: 2026-02-02 | **Last Amended**: 2026-02-02
