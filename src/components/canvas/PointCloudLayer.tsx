import { useMemo, useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { BufferGeometry, BufferAttribute, Vector3, Euler } from 'three'
import { useStore } from '../../store/useStore'
import { generateIntensityColors, generatePlainColors } from '../../lib/utils/colorMaps'

export default function PointCloudLayer() {
  const currentFile = useStore((state) => state.currentFile)
  const renderMode = useStore((state) => state.settings.renderMode)
  const pointSize = useStore((state) => state.settings.pointSize)
  const minIntensity = useStore((state) => state.filters.minIntensity)
  const maxIntensity = useStore((state) => state.filters.maxIntensity)
  const { camera, invalidate } = useThree()
  const initializedRef = useRef(false)

  // Filter points based on intensity
  const filteredData = useMemo(() => {
    if (!currentFile) return null

    const intensities = currentFile.intensities
    if (!intensities) {
      // No intensity filtering needed
      return {
        positions: currentFile.positions,
        intensities: null,
        colors: currentFile.colors,
        pointCount: currentFile.pointCount,
      }
    }

    // Filter by intensity range
    const filteredIndices: number[] = []
    for (let i = 0; i < currentFile.pointCount; i++) {
      const intensity = intensities[i]
      if (intensity >= minIntensity && intensity <= maxIntensity) {
        filteredIndices.push(i)
      }
    }

    const filteredPositions = new Float32Array(filteredIndices.length * 3)
    const filteredIntensities = new Float32Array(filteredIndices.length)
    const filteredColors = currentFile.colors ? new Float32Array(filteredIndices.length * 3) : null

    for (let i = 0; i < filteredIndices.length; i++) {
      const idx = filteredIndices[i]
      filteredPositions[i * 3] = currentFile.positions[idx * 3]
      filteredPositions[i * 3 + 1] = currentFile.positions[idx * 3 + 1]
      filteredPositions[i * 3 + 2] = currentFile.positions[idx * 3 + 2]
      filteredIntensities[i] = intensities[idx]

      if (currentFile.colors && filteredColors) {
        filteredColors[i * 3] = currentFile.colors[idx * 3]
        filteredColors[i * 3 + 1] = currentFile.colors[idx * 3 + 1]
        filteredColors[i * 3 + 2] = currentFile.colors[idx * 3 + 2]
      }
    }

    return {
      positions: filteredPositions,
      intensities: filteredIntensities,
      colors: filteredColors,
      pointCount: filteredIndices.length,
    }
  }, [currentFile, minIntensity, maxIntensity])

  // Create geometry from filtered point cloud data
  const geometry = useMemo(() => {
    if (!filteredData) return null

    const geom = new BufferGeometry()
    geom.setAttribute('position', new BufferAttribute(filteredData.positions, 3))

    return geom
  }, [filteredData])

  // Generate colors based on render mode
  const colors = useMemo(() => {
    if (!filteredData || !geometry) return null

    let colorArray: Float32Array

    if (renderMode === 'intensity' && filteredData.intensities) {
      colorArray = generateIntensityColors(filteredData.intensities)
    } else if (renderMode === 'color' && filteredData.colors) {
      colorArray = filteredData.colors
    } else {
      colorArray = generatePlainColors(filteredData.pointCount)
    }

    return colorArray
  }, [filteredData, renderMode, geometry])

  // Update geometry colors
  useEffect(() => {
    if (geometry && colors) {
      geometry.setAttribute('color', new BufferAttribute(colors, 3))
      geometry.attributes.color.needsUpdate = true
      invalidate() // Force re-render when colors change
    }
  }, [geometry, colors, invalidate])

  // Center camera on point cloud when FIRST loaded (not on filter changes)
  useEffect(() => {
    if (currentFile && !initializedRef.current) {
      const center = currentFile.bounds.getCenter(new Vector3())
      const size = currentFile.bounds.getSize(new Vector3())
      const maxDim = Math.max(size.x, size.y, size.z)
      
      // Position camera diagonally from center for XY-horizontal view
      camera.position.set(center.x + maxDim, center.y + maxDim, center.z + maxDim * 1.5)
      camera.lookAt(center)
      camera.updateProjectionMatrix()
      initializedRef.current = true
      invalidate()
    }
  }, [currentFile, camera, invalidate])

  // Reset initialization flag when file changes
  useEffect(() => {
    initializedRef.current = false
  }, [currentFile?.id])

  if (!currentFile || !geometry) return null

  // X軸周りに-90度回転してXY平面を水平に
  const rotation = new Euler(-Math.PI / 2, 0, 0)

  return (
    <group rotation={rotation}>
      <points geometry={geometry}>
        <pointsMaterial size={pointSize} vertexColors={true} sizeAttenuation={true} />
      </points>
    </group>
  )
}
