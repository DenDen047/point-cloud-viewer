# Research: Point Cloud Viewer Technology Stack

**Feature**: `001-point-cloud-viewer` | **Date**: 2026-02-02

## 1. UI Component Library

**Decision**: **Material UI (MUI)**

**Rationale**:
- **Popularity**: It is the most widely used React UI library, meaning finding solutions to problems is extremely easy (StackOverflow, tutorials).
- **Beginner Friendly**: Provides a comprehensive set of pre-built components (Buttons, Sliders, Layouts) that work out of the box with accessible defaults.
- **Documentation**: Excellent, interactive documentation.
- **Alignment**: Fits the user's request for a "modern and popular" stack that is "easy to understand".

**Alternatives Considered**:
- **Mantine**: Very modern, great hooks, but slightly steeper learning curve for styling compared to MUI's default "it just works" box model for absolute beginners.
- **Tailwind CSS + Headless UI**: Too low-level. Requires more CSS knowledge and wiring up logic, which contradicts the "easy for beginners" goal for this prototype.

## 2. State Management

**Decision**: **Zustand**

**Rationale**:
- **R3F Compatibility**: It is the de-facto standard for React Three Fiber (R3F) applications. It avoids the "Context Trap" where updating a value re-renders the entire component tree, which causes lag in 3D apps.
- **Simplicity**: Minimal boilerplate compared to Redux. Usage is very similar to standard React hooks (`useStore(state => state.value)`).
- **Performance**: Supports "transient updates" (subscribing to changes without re-rendering), which is critical for high-performance 3D loops.

**Alternatives Considered**:
- **React Context**: Good for simple apps, but notoriously bad for high-frequency updates (like 60fps animations or rapid slider movements) as it triggers re-renders of all consumers.
- **Redux**: Too much boilerplate for a prototype. Overkill.

## 3. 3D Rendering & Performance

**Decision**: **React Three Fiber (R3F) + Drei**

**Key Patterns**:
- **BufferGeometry**: We MUST use `BufferGeometry` for point clouds. We cannot create an object class for each point; it must be a single mesh with a `Float32Array` of positions and colors.
- **On-Demand Rendering**: We will set `<Canvas frameloop="demand">`. This ensures the loop only runs when the user interacts (rotates/zooms) or when data loads, saving laptop battery (important for web apps). `OrbitControls` from `drei` handles the invalidation automatically.
- **Refs for Animation**: If we add animations, we must use `useFrame` and `ref.current` mutation, avoiding React state in the render loop.

## 4. Binary Parsing

**Decision**: **Native `ArrayBuffer` + `DataView`/`TypedArrays`**

**Rationale**:
- **Performance**: JavaScript's `Float32Array` is a direct view into memory and is extremely fast for parsing binary data like `.bin` files.
- **Simplicity**: No external heavy libraries needed for simple `[x, y, z, intensity]` parsing.
- **PLY Support**: We will use a lightweight PLY parser (or standard `PLYLoader` from three.js examples adapted for R3F) to handle the headers and varied formats (ASCII/Binary) of PLY files.
