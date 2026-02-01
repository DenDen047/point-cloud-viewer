import { Html } from '@react-three/drei'
import { Vector3 } from 'three'
import { useStore } from '../../store/useStore'
import { Typography, Paper } from '@mui/material'
import { useMemo } from 'react'

export default function ScaleIndicator() {
  const currentFile = useStore((state) => state.currentFile)

  const scaleInfo = useMemo(() => {
    if (!currentFile) return null

    const size = currentFile.bounds.getSize(new Vector3())
    return {
      x: size.x.toFixed(2),
      y: size.y.toFixed(2),
      z: size.z.toFixed(2),
    }
  }, [currentFile])

  if (!scaleInfo) return null

  return (
    <Html
      fullscreen
      style={{
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      <Paper
        sx={{
          position: 'absolute',
          top: 16,
          left: 16,
          p: 1.5,
          backgroundColor: 'rgba(26, 26, 26, 0.9)',
          backdropFilter: 'blur(8px)',
          minWidth: 150,
        }}
        elevation={4}
      >
        <Typography variant="caption" component="div" sx={{ fontWeight: 'bold', mb: 0.5 }}>
          Point Cloud Scale (m)
        </Typography>
        <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
          X: {scaleInfo.x} m
        </Typography>
        <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
          Y: {scaleInfo.y} m
        </Typography>
        <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
          Z: {scaleInfo.z} m
        </Typography>
      </Paper>
    </Html>
  )
}
