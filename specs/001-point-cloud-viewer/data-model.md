# Data Model: Point Cloud Viewer

**Feature**: `001-point-cloud-viewer` | **Date**: 2026-02-02

## 1. Domain Entities

### PointCloud
Represents the loaded 3D data.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier for the loaded file (UUID). |
| `fileName` | `string` | Original name of the uploaded file. |
| `pointCount` | `number` | Total number of points. |
| `positions` | `Float32Array` | Flat array of x, y, z coordinates [x1, y1, z1, x2, ...]. |
| `intensities` | `Float32Array` | (Optional) Flat array of normalized intensity values [0.0 - 1.0]. |
| `colors` | `Float32Array` | (Optional) Flat array of r, g, b values [0.0 - 1.0]. |
| `bounds` | `Box3` | The Axis-Aligned Bounding Box (min/max) of the data for camera centering. |

### ViewerSettings
Controls how the scene is rendered.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `renderMode` | `Enum` | `'intensity'` | Mode: `'intensity'`, `'color'`, `'plain'`. |
| `pointSize` | `number` | `0.05` | Size of the points in world units. |
| `showGrid` | `boolean` | `true` | Visibility of the reference grid. |
| `backgroundColor` | `string` | `'#000000'` | Canvas background color. |

### FilterState
Criteria for visibility culling.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `minIntensity` | `number` | `0.0` | Minimum intensity to display (0.0 - 1.0). |
| `maxIntensity` | `number` | `1.0` | Maximum intensity to display (0.0 - 1.0). |
| `clipBox` | `Box3` | `[-Infinity, Infinity]` | Spatial bounds. Points outside are hidden (implemented via shader or geometry subset). |

## 2. Store Interface (Zustand)

```typescript
interface AppState {
  // Data
  currentFile: PointCloud | null;
  error: string | null;
  isLoading: boolean;
  loadProgress: number; // 0-100

  // Settings
  settings: ViewerSettings;
  filters: FilterState;

  // Actions
  loadFile: (file: File) => Promise<void>;
  setRenderMode: (mode: 'intensity' | 'color' | 'plain') => void;
  setFilter: (filter: Partial<FilterState>) => void;
  resetView: () => void;
}
```

## 3. File Formats

### .bin (KITTI-style)
- **Structure**: Continuous binary stream of Float32.
- **Layout**: `[x, y, z, intensity, x, y, z, intensity, ...]`
- **Stride**: 16 bytes (4 floats * 4 bytes).

### .ply (Polygon File Format)
- **Header**: Standard PLY header (ASCII) defining `element vertex` and properties (`x`, `y`, `z`, `red`, `green`, `blue`, `intensity`).
- **Body**: ASCII or Binary Little Endian / Big Endian.
- **Handling**: We parse standard property names. If `intensity` (or `scalar_intensity` etc.) is missing, we disable intensity mode.
