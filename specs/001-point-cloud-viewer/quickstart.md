# Quickstart: 3D Point Cloud Viewer Development

**Feature**: `001-point-cloud-viewer` | **Date**: 2026-02-02

## 1. Prerequisites

- **Node.js**: v20 or higher.
- **Package Manager**: npm (bundled with Node) or bun/pnpm.

## 2. Setup

The project will be initialized using Vite.

```bash
# Initialize project
npm create vite@latest point-cloud-viewer -- --template react-ts
cd point-cloud-viewer

# Install dependencies
# Core
npm install three @types/three @react-three/fiber @react-three/drei
# UI
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
# State
npm install zustand
# Utilities
npm install uuid
```

## 3. Directory Structure

Ensure your `src` folder matches the plan:

```bash
mkdir -p src/components/canvas src/components/ui src/components/layout src/hooks src/lib src/store src/types
```

## 4. Running the Dev Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 5. Development Guidelines

- **Coordinate System**: Y-up is the default for Three.js. If data is Z-up (common in LiDAR), apply a rotation to the root group container, NOT every point.
- **Performance**:
  - Always use `useMemo` for Geometries.
  - Do not put console logs in the render loop.
  - Use the `Stats` component from `@react-three/drei` to monitor FPS.
