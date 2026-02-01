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
    
    // 点群は-90度回転されているので、座標を入れ替える
    // 元のY -> 新しいZ (垂直)
    // 元のZ -> 新しいY (水平)
    return {
      x: size.x.toFixed(2),
      y: size.z.toFixed(2), // 元のZ -> 新しいY
      z: size.y.toFixed(2), // 元のY -> 新しいZ
    }
  }, [currentFile])

  if (!scaleInfo) return null

  return (
    <Html
      position={[0, 0, 0]}
      style={{
        position: 'fixed',
        top: '80px',
        left: '360px',
        pointerEvents: 'none',
        userSelect: 'none',
        zIndex: 1000,
      }}
    >
      <Paper
        sx={{
          p: 1.5,
          backgroundColor: 'rgba(26, 26, 26, 0.9)',
          backdropFilter: 'blur(8px)',
          minWidth: 180,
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
          Z: {scaleInfo.z} m (vertical)
        </Typography>
      </Paper>
    </Html>
  )
}
