# Tasks: 3D Point Cloud Viewer

**Feature**: `001-point-cloud-viewer` | **Date**: 2026-02-02

## Phase 1: Setup
**Goal**: Initialize the project structure and install dependencies.

- [X] T001 Initialize Vite project with React and TypeScript template in `.`
- [X] T002 Install core dependencies (Three.js, R3F, Drei) and UI libraries (MUI, Zustand)
- [X] T003 Setup project directory structure (`src/components`, `src/lib`, `src/store`, etc.) per plan
- [X] T004 Configure ESLint and Prettier rules for code quality
- [X] T005 [P] Setup Vitest environment for unit testing in `vite.config.ts`

## Phase 2: Foundation
**Goal**: Establish the core application shell, state management, and basic 3D canvas.

- [X] T006 Define TypeScript interfaces (`PointCloud`, `ViewerSettings`, `FilterState`) in `src/types/index.ts`
- [X] T007 Implement initial Zustand store with `isLoading` and `error` state in `src/store/useStore.ts`
- [X] T008 [P] Create Main Layout shell with MUI (AppBar, Sidebar, Content) in `src/components/layout/MainLayout.tsx`
- [X] T009 Create basic `ViewerCanvas` component with `<Canvas>` and `OrbitControls` in `src/components/canvas/ViewerCanvas.tsx`
- [X] T010 Integrate Layout and Canvas into `src/App.tsx`

## Phase 3: User Story 1 - Load and View Point Clouds
**Goal**: Users can drag & drop PLY/BIN files and see them rendered in 3D.
**Priority**: P1

- [X] T011 [US1] Create unit tests for BIN parser logic in `tests/unit/parsers.test.ts`
- [X] T012 [US1] Implement BIN parser (Float32Array `x,y,z,intensity`) in `src/lib/parsers/binParser.ts`
- [X] T013 [US1] Implement PLY loading utility (wrapper around Three.js PLYLoader) in `src/lib/loaders/plyLoader.ts`
- [X] T014 [US1] Create `FileDropzone` UI component for handling file uploads in `src/components/ui/FileDropzone.tsx`
- [X] T015 [US1] Implement `loadFile` action in Zustand store to process files and update `currentFile` state in `src/store/useStore.ts`
- [X] T016 [US1] Create `PointCloudLayer` component to render `points` with `bufferGeometry` in `src/components/canvas/PointCloudLayer.tsx`
- [X] T017 [US1] Implement large file check (>300MB) rejection logic in `src/store/useStore.ts`
- [X] T018 [US1] [P] Implement loading progress indicator UI in `src/components/ui/LoadingOverlay.tsx`

## Phase 4: User Story 2 - Visualize Data (Intensity/Color)
**Goal**: Toggle visualization modes between Intensity gradient, RGB color, and Plain white.
**Priority**: P1

- [X] T019 [US2] Implement color mapping utility (scalar intensity -> RGB gradient) in `src/lib/utils/colorMaps.ts`
- [X] T020 [US2] Add `renderMode` state and toggle action to Zustand store in `src/store/useStore.ts`
- [X] T021 [US2] Update `PointCloudLayer` to regenerate `color` attribute based on selected `renderMode` in `src/components/canvas/PointCloudLayer.tsx`
- [X] T022 [US2] Create `ViewerControls` UI panel with ToggleGroup for Render Mode in `src/components/ui/ViewerControls.tsx`
- [X] T023 [US2] Implement fallback logic: Disable modes if data is missing (e.g. no intensity) in `src/components/ui/ViewerControls.tsx`

## Phase 5: User Story 3 - Scale Visualization
**Goal**: Display visual reference for scale (Grid/Axes).
**Priority**: P2

- [X] T024 [US3] Create `SceneHelpers` component containing `GridHelper` and `AxesHelper` in `src/components/canvas/SceneHelpers.tsx`
- [X] T025 [US3] Configure GridHelper to represent 1 meter units (e.g., 10x10 grid) in `src/components/canvas/SceneHelpers.tsx`
- [X] T026 [US3] Add `showGrid` toggle to `ViewerSettings` in store and UI controls in `src/components/ui/ViewerControls.tsx`

## Phase 6: User Story 4 - Data Filtering
**Goal**: Filter points by Intensity range and Coordinate bounds.
**Priority**: P2

- [X] T027 [US4] Add `FilterState` (min/max intensity, bounds) and actions to Zustand store in `src/store/useStore.ts`
- [X] T028 [US4] Add Range Sliders for Intensity and ROI inputs to `ViewerControls` in `src/components/ui/ViewerControls.tsx`
- [X] T029 [US4] Implement efficient visibility filtering logic (e.g., geometry subset or shader-based discard) in `src/components/canvas/PointCloudLayer.tsx`
- [X] T030 [US4] [P] Verify performance: Ensure filtering updates happen in <200ms for 150k points

## Phase 7: Polish & Cross-Cutting
**Goal**: Final cleanups, error handling, and E2E verification.

- [X] T031 Refine Error handling UI (Toast/Snackbar) for parse errors in `src/components/ui/ErrorNotification.tsx`
- [X] T032 Verify PLY/BIN file support with provided test data (`data/prefix_2_1746579586_3144230.bin`)
- [X] T033 Polish UI styling (Material UI Theme adjustments) for a professional dark mode look in `src/theme.ts`

## Dependencies

1. **Phase 1 (Setup)**: Blocks everything.
2. **Phase 2 (Foundation)**: Blocks all User Stories.
3. **Phase 3 (Load/View)**: Blocks Phase 4, 5, 6 (Need data to visualize/filter).
4. **Phase 4 (Color)**: Independent from 5 & 6, but builds on 3.
5. **Phase 5 (Scale)**: Independent, but makes sense to add after basic view.
6. **Phase 6 (Filter)**: Dependent on 3, effectively independent of 4 & 5.

## Implementation Strategy

- **MVP Scope**: Phases 1, 2, and 3. This enables loading and viewing the geometry (US1).
- **Full Prototype**: Add Phases 4, 5, and 6.
- **Verification**: Use the `data/prefix_2_1746579586_3144230.bin` file manually with Cursor's Browser Tool after Phase 3 to verify the MVP.
