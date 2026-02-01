# Point Cloud Viewer

A modern, browser-based 3D point cloud viewer for visualizing PLY and BIN files.

## Features

- **Load & View**: Drag-and-drop support for PLY and BIN (KITTI-style) point cloud files
- **Visualization Modes**: Toggle between Intensity gradient, RGB color, and Plain rendering
- **Filtering**: Filter points by intensity range
- **Scale Reference**: Visual grid and axes for understanding dimensions
- **Performance**: Handles 150k+ points at 60 FPS

## Getting Started

### Prerequisites

- Node.js 20 or higher

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Testing

```bash
npm test
```

## Usage

1. Open the application in your browser
2. Drag and drop a `.ply` or `.bin` file into the upload area, or click to browse
3. Use the controls in the sidebar to:
   - Switch between visualization modes (Intensity, Color, Plain)
   - Adjust point size
   - Filter by intensity range
   - Toggle the reference grid

## File Format Support

### BIN (KITTI-style)
- Binary format with `x, y, z, intensity` float32 values
- 16 bytes per point (4 floats × 4 bytes)

### PLY (Polygon File Format)
- Standard PLY format (ASCII or Binary)
- Supports vertex positions and optional properties (color, intensity)

## Technology Stack

- **React 19** + **TypeScript**
- **Vite** (Build tool)
- **Three.js** + **React Three Fiber** (3D rendering)
- **Material UI** (UI components)
- **Zustand** (State management)
- **Vitest** (Testing)

## License

MIT
