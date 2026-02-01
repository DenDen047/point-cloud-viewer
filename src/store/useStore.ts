import { create } from 'zustand'
import { Box3 } from 'three'
import type { AppState, PointCloud, RenderMode, FilterState } from '../types'

export const useStore = create<AppState>((set) => ({
  // Data
  currentFile: null,
  error: null,
  isLoading: false,
  loadProgress: 0,

  // Settings
  settings: {
    renderMode: 'intensity',
    pointSize: 0.05,
    showGrid: true,
    backgroundColor: '#000000',
  },

  filters: {
    minIntensity: 0.0,
    maxIntensity: 1.0,
    clipBox: new Box3(),
  },

  // Actions
  loadFile: async (file: File) => {
    set({ isLoading: true, loadProgress: 0, error: null })
    
    try {
      // Check file size (300MB limit)
      const MAX_FILE_SIZE = 300 * 1024 * 1024
      if (file.size > MAX_FILE_SIZE) {
        throw new Error(`File too large (Limit: ${MAX_FILE_SIZE / (1024 * 1024)}MB)`)
      }

      // Dynamic import to avoid circular dependency
      const { loadBinFile } = await import('../lib/parsers/binParser')
      const { loadPlyFile } = await import('../lib/loaders/plyLoader')

      let pointCloud: PointCloud
      const extension = file.name.toLowerCase().split('.').pop()

      if (extension === 'bin') {
        pointCloud = await loadBinFile(file)
      } else if (extension === 'ply') {
        pointCloud = await loadPlyFile(file)
      } else {
        throw new Error(`Unsupported file format: .${extension}`)
      }

      set({ 
        currentFile: pointCloud, 
        isLoading: false,
        loadProgress: 100,
        error: null 
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      set({ error: errorMessage, isLoading: false, currentFile: null })
    }
  },

  setRenderMode: (mode: RenderMode) =>
    set((state) => ({
      settings: { ...state.settings, renderMode: mode },
    })),

  setFilter: (filter: Partial<FilterState>) =>
    set((state) => ({
      filters: { ...state.filters, ...filter },
    })),

  setIntensityRange: (min: number, max: number) =>
    set((state) => ({
      filters: { ...state.filters, minIntensity: min, maxIntensity: max },
    })),

  setPointSize: (size: number) =>
    set((state) => ({
      settings: { ...state.settings, pointSize: size },
    })),

  setShowGrid: (show: boolean) =>
    set((state) => ({
      settings: { ...state.settings, showGrid: show },
    })),

  resetView: () =>
    set({
      filters: {
        minIntensity: 0.0,
        maxIntensity: 1.0,
        clipBox: new Box3(),
      },
    }),

  clearError: () => set({ error: null }),
}))
