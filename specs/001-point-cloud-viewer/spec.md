# Feature Specification: 3D Point Cloud Viewer

**Feature Branch**: `001-point-cloud-viewer`
**Created**: 2026-02-02
**Status**: Draft
**Input**: User description: "3D点群をブラウザ上で表示して、簡単に確認できるアプリを作りたいです。主要な入力形式に対応してください。特にPLYとBINは必須です。入力点群がLiDARで取得されたものの場合、レーザーの反射強度の情報が入っている場合がありますが、その場合は点群のカラーが変わるようにしてください。表示上では点群のスケールも知りたいので、ユーザーに点群のスケールが数値で伝わるようなデザインをお願いします。LiDARの反射強度と有効座標領域で表示する点群をフィルタできる機能をつけてください。"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Load and View Point Clouds (Priority: P1)

As a user, I want to upload 3D point cloud files (PLY or BIN) to the browser so that I can inspect the 3D data visually without installing desktop software.

**Why this priority**: Core functionality; without loading and rendering, the app has no value.

**Independent Test**: Can be tested by dragging and dropping a PLY or BIN file and verifying that a 3D point cloud appears in the viewport.

**Acceptance Scenarios**:

1. **Given** a PLY file (ASCII or Binary), **When** the user uploads it, **Then** the system parses the vertices and displays them in the 3D viewer.
2. **Given** a BIN file (Raw float32), **When** the user uploads it, **Then** the system parses it as `(x, y, z, intensity)` tuples and displays the points.
3. **Given** an invalid or corrupted file, **When** uploaded, **Then** the system displays a clear error message.

---

### User Story 2 - Visualize Point Cloud Data (Intensity/Color) (Priority: P1)

As a user, I want to see point clouds colored by their attributes (Intensity or RGB) and be able to toggle between these modes so that I can analyze the data structure effectively or view a clean geometry.

**Why this priority**: specified as a key requirement for LiDAR data analysis and general viewing.

**Independent Test**: Load a file with both intensity and color (or just one), and cycle through the display modes (Intensity, Color, Plain).

**Acceptance Scenarios**:

1. **Given** a point cloud with 'intensity' data, **When** displayed in "Intensity Mode", **Then** points are colored using a gradient (e.g., blue to red) based on the intensity value.
2. **Given** a point cloud with RGB color data, **When** displayed in "Color Mode", **Then** points use the file's RGB values.
3. **Given** any point cloud, **When** the user selects "Plain Mode", **Then** all points are rendered in a single uniform color (e.g., white or grey).
4. **Given** a file without intensity/color, **When** the user tries to select that mode, **Then** the option is disabled or shows a fallback message.

---

### User Story 3 - Scale Visualization (Priority: P2)

As a user, I want to see numerical scale indicators in the 3D view so that I understand the physical dimensions of the scanned object or scene.

**Why this priority**: User specifically requested scale awareness ("scale is known numerically").

**Independent Test**: View a known object (e.g., a 1m cube) and verify the grid/axes confirm it aligns with 1 unit/meter.

**Acceptance Scenarios**:

1. **Given** a loaded point cloud, **When** viewing the scene, **Then** a grid or axis system with numerical labels (e.g., "10m", "20m") is visible.
2. **Given** the user zooms in/out, **When** the camera moves, **Then** the grid/scale adapts or remains referenced correctly to the world coordinates.

---

### User Story 4 - Data Filtering (Priority: P2)

As a user, I want to filter points based on intensity and coordinate bounds so that I can isolate regions of interest and remove noise or distant points.

**Why this priority**: Essential for analyzing specific parts of large or noisy datasets.

**Independent Test**: Adjust the filter sliders and observe points disappearing/reappearing in real-time.

**Acceptance Scenarios**:

1. **Given** a loaded point cloud with intensity, **When** the user adjusts the "Minimum Intensity" slider, **Then** points with intensity below the threshold are hidden.
2. **Given** any point cloud, **When** the user defines a Coordinate Region of Interest (e.g., X range [0, 10]), **Then** points outside this box are hidden.

---

### Edge Cases

- **File Size**: Files exceeding a defined threshold (e.g., 300MB) MUST be rejected before processing to prevent browser crashes. The system should display a specific error: "File too large (Limit: 300MB)".
- **BIN Format Ambiguity**: The system attempts to parse BIN files as standard `x, y, z, intensity` (common in ROS/LiDAR). If parsing fails (e.g., file length not a multiple of 16 bytes for float32x4), the system MUST show an error: "Unable to parse BIN format".
- **Missing Intensity**:
    - If a file lacks intensity but has RGB Color, the system defaults to "Color Mode".
    - If a file lacks both, it defaults to "Plain Mode".
    - Users can manually toggle between "Intensity", "Color", and "Plain" modes if the data supports it.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow file selection or drag-and-drop of `.ply` and `.bin` files.
- **FR-002**: System MUST parse `.bin` files assuming a sequence of Float32 values structured as `[x, y, z, intensity]`. If parsing fails, show an error.
- **FR-003**: System MUST parse `.ply` files (supporting standard headers for vertex positions and optional properties).
- **FR-004**: System MUST render the point cloud in an interactive 3D canvas (rotate, pan, zoom).
- **FR-005**: System MUST map the 'intensity' value to a color gradient if the field exists.
- **FR-006**: System MUST display a reference grid or axes with numerical labels indicating distance/coordinates.
- **FR-007**: System MUST provide UI controls to set a minimum and maximum threshold for Intensity filtering.
- **FR-008**: System MUST provide UI controls to set Min/Max bounds for X, Y, and Z coordinates (Clipping Box/ROI).
- **FR-009**: System MUST update the visibility of points in real-time (or near real-time) when filters change.
- **FR-010**: System MUST reject files larger than a pre-defined threshold (default 300MB) and display a user-friendly error message.
- **FR-011**: System MUST provide a toggle interface to switch rendering modes between "Intensity", "RGB Color", and "Plain".

### Key Entities

- **Point Cloud**: Collection of vertices, each having Position (x,y,z) and optional scalar fields (Intensity) or Color (r,g,b).
- **Viewport**: The 3D canvas rendering the scene.
- **Filter State**: The current configuration of min/max intensity and x/y/z bounds.
- **Render Mode**: Current visualization state (Intensity, Color, Plain).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can load a typical LiDAR frame (~150,000 points) and render it at >30 FPS on a standard laptop.
- **SC-002**: Users can clearly identify the dimensions of a structure using the on-screen scale indicators (verified by visual inspection).
- **SC-003**: Filtering operations (changing a slider) update the visual display in under 200ms for standard datasets (<200k points).
- **SC-004**: System supports PLY and BIN file extensions explicitly.
- **SC-005**: Files >300MB are blocked from loading with <1s latency (check happens before parse).

## Assumptions

- **BIN Format**: We assume `.bin` files are uncompressed binary arrays of Float32s in `x, y, z, intensity` order (common in autonomous driving datasets like KITTI).
- **Coordinate System**: We assume a generic Cartesian coordinate system where 1 unit = 1 meter (typical for LiDAR), but the viewer is unit-agnostic.
- **Browser Support**: Modern browsers with WebGL support (Chrome, Firefox, Edge).
