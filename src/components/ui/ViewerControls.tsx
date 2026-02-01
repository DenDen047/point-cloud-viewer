import {
  Box,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
  Slider,
  FormControlLabel,
  Switch,
  Divider,
} from '@mui/material'
import { useStore } from '../../store/useStore'
import type { RenderMode } from '../../types'

export default function ViewerControls() {
  const currentFile = useStore((state) => state.currentFile)
  const renderMode = useStore((state) => state.settings.renderMode)
  const pointSize = useStore((state) => state.settings.pointSize)
  const showGrid = useStore((state) => state.settings.showGrid)
  const minIntensity = useStore((state) => state.filters.minIntensity)
  const maxIntensity = useStore((state) => state.filters.maxIntensity)
  const setRenderMode = useStore((state) => state.setRenderMode)
  const setPointSize = useStore((state) => state.setPointSize)
  const setShowGrid = useStore((state) => state.setShowGrid)
  const setIntensityRange = useStore((state) => state.setIntensityRange)

  if (!currentFile) return null

  const hasIntensity = !!currentFile.intensities
  const hasColors = !!currentFile.colors

  const handleRenderModeChange = (_: React.MouseEvent<HTMLElement>, newMode: RenderMode | null) => {
    if (newMode) {
      setRenderMode(newMode)
    }
  }

  const handleIntensityRangeChange = (_: Event, value: number | number[]) => {
    const [min, max] = value as number[]
    setIntensityRange(min, max)
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Divider sx={{ mb: 2 }} />
      
      <Typography variant="subtitle2" gutterBottom>
        Visualization Mode
      </Typography>
      <ToggleButtonGroup
        value={renderMode}
        exclusive
        onChange={handleRenderModeChange}
        aria-label="render mode"
        size="small"
        fullWidth
        sx={{ mb: 3 }}
      >
        <ToggleButton value="intensity" disabled={!hasIntensity}>
          Intensity
        </ToggleButton>
        <ToggleButton value="color" disabled={!hasColors}>
          Color
        </ToggleButton>
        <ToggleButton value="plain">Plain</ToggleButton>
      </ToggleButtonGroup>

      {!hasIntensity && renderMode === 'intensity' && (
        <Typography variant="caption" color="error" sx={{ mb: 2, display: 'block' }}>
          No intensity data available
        </Typography>
      )}

      {!hasColors && renderMode === 'color' && (
        <Typography variant="caption" color="error" sx={{ mb: 2, display: 'block' }}>
          No color data available
        </Typography>
      )}

      <Typography variant="subtitle2" gutterBottom>
        Point Size
      </Typography>
      <Slider
        value={pointSize}
        onChange={(_, value) => setPointSize(value as number)}
        min={0.01}
        max={0.5}
        step={0.01}
        valueLabelDisplay="auto"
        sx={{ mb: 3 }}
      />

      {hasIntensity && (
        <>
          <Typography variant="subtitle2" gutterBottom>
            Intensity Filter Range
          </Typography>
          <Slider
            value={[minIntensity, maxIntensity]}
            onChange={handleIntensityRangeChange}
            min={0}
            max={1}
            step={0.01}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => value.toFixed(2)}
            sx={{ mb: 3 }}
          />
        </>
      )}

      <FormControlLabel
        control={<Switch checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} />}
        label="Show Grid"
      />

      <Divider sx={{ my: 2 }} />

      <Typography variant="caption" color="text.secondary">
        <strong>Points:</strong> {currentFile.pointCount.toLocaleString()}
        <br />
        <strong>File:</strong> {currentFile.fileName}
      </Typography>
    </Box>
  )
}
