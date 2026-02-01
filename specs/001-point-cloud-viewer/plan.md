# Implementation Plan: 3D Point Cloud Viewer

**Branch**: `001-point-cloud-viewer` | **Date**: 2026-02-02 | **Spec**: [specs/001-point-cloud-viewer/spec.md](specs/001-point-cloud-viewer/spec.md)
**Input**: Feature specification from `/specs/001-point-cloud-viewer/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a modern, browser-based 3D point cloud viewer to visualize PLY and BIN files. The application will be a Single Page Application (SPA) using React and Three.js (via React Three Fiber). It will focus on performance (handling ~150k+ points), ease of use (drag-and-drop), and visual clarity (intensity mapping, scale grid). The implementation targets a "modern and popular" stack that remains accessible to developers new to web technologies.

## Technical Context

**Language/Version**: TypeScript 5.x (Node.js 20+ for dev tooling)
**Primary Dependencies**:
- React 18+ (UI Framework)
- Vite (Build Tool)
- Three.js + React Three Fiber (3D Rendering)
- Drei (R3F Utilities)
- UI Component Library: Material UI (MUI) - Selected for popularity, comprehensive documentation, and ease of use for beginners.
- State Management: Zustand - Selected for seamless integration with R3F (transient updates) and simplicity compared to Redux/Context for high-performance 3D state.
**Storage**: N/A (Client-side file processing only)
**Testing**: Vitest (Unit), Cursor Browser Tool (E2E/Verification)
**Target Platform**: Modern Web Browsers (Chrome, Edge, Firefox)
**Project Type**: Single Page Application (Web)
**Performance Goals**: 60 FPS for typical LiDAR frames (~150k points), <1s load time for valid files.
**Constraints**: Client-side only parsing, limited to browser memory constraints.
**Scale/Scope**: Prototype scope, single view, focused feature set.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Code Quality**: TypeScript is enforced. ESLint/Prettier will be configured.
- **II. Testing**: Vitest for logic (parsers). Use Cursor's Browser Tool for verifying UI behavior instead of setting up a heavy E2E framework like Playwright for this prototype.
- **III. UX**: Standard OrbitControls for 3D navigation. clear loading indicators for file parsing.
- **IV. High-Performance**: Use `BufferGeometry` and `Float32Array` for point data. Avoid object overhead per point.

## Project Structure

### Documentation (this feature)

```text
specs/001-point-cloud-viewer/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── canvas/          # 3D specific components (Scene, Points, Grid)
│   ├── ui/              # 2D UI overlay (Controls, Upload)
│   └── layout/          # Main application layout
├── hooks/               # Custom React hooks
├── lib/                 # Parsers (PLY, BIN) and Color mappers
├── store/               # State management (if needed)
├── types/               # TypeScript definitions
└── App.tsx              # Root component

tests/
└── unit/                # Vitest tests
```

**Structure Decision**: Single project structure using Vite's standard layout. This is the most common and "popular" way to build React apps today, aligning with the user's request.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| React + R3F | User requested "modern and popular". Vanilla Three.js is imperative and harder to manage UI state. | Vanilla JS is less declarative and harder to maintain as UI grows. |
