import { Box3 } from 'three'

export interface PointCloud {
  id: string
  fileName: string
  pointCount: number
  positions: Float32Array
  intensities?: Float32Array | null
  colors?: Float32Array | null
  bounds: Box3
}

export type RenderMode = 'intensity' | 'color' | 'plain'

export interface ViewerSettings {
  renderMode: RenderMode
  pointSize: number
  showGrid: boolean
  backgroundColor: string
}

export interface FilterState {
  minIntensity: number
  maxIntensity: number
  clipBox: Box3
}

export interface AppState {
  // Data
  currentFile: PointCloud | null
  error: string | null
  isLoading: boolean
  loadProgress: number

  // Settings
  settings: ViewerSettings
  filters: FilterState

  // Actions
  loadFile: (file: File) => Promise<void>
  setRenderMode: (mode: RenderMode) => void
  setFilter: (filter: Partial<FilterState>) => void
  setIntensityRange: (min: number, max: number) => void
  setPointSize: (size: number) => void
  setShowGrid: (show: boolean) => void
  resetView: () => void
  clearError: () => void
}
