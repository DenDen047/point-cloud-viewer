import { Box3, Vector3 } from 'three'
import { v4 as uuidv4 } from 'uuid'
import type { PointCloud } from '../../types'

interface BinParseResult {
  pointCount: number
  positions: Float32Array
  intensities: Float32Array | null
  bounds: Box3
}

export function parseBinFile(buffer: ArrayBuffer): BinParseResult {
  const byteLength = buffer.byteLength

  // Check if file size is valid (must be multiple of 16 bytes: 4 floats * 4 bytes)
  if (byteLength % 16 !== 0) {
    throw new Error(
      'Invalid BIN format: File size must be a multiple of 16 bytes (4 float32 values per point)'
    )
  }

  const pointCount = byteLength / 16
  const floatArray = new Float32Array(buffer)

  // Allocate output arrays
  const positions = new Float32Array(pointCount * 3)
  const intensities = new Float32Array(pointCount)

  // Parse data and find min/max intensity for normalization
  let minIntensity = Infinity
  let maxIntensity = -Infinity

  for (let i = 0; i < pointCount; i++) {
    const offset = i * 4
    positions[i * 3] = floatArray[offset]
    positions[i * 3 + 1] = floatArray[offset + 1]
    positions[i * 3 + 2] = floatArray[offset + 2]
    intensities[i] = floatArray[offset + 3]

    minIntensity = Math.min(minIntensity, intensities[i])
    maxIntensity = Math.max(maxIntensity, intensities[i])
  }

  // Normalize intensities to 0-1 range
  const intensityRange = maxIntensity - minIntensity
  if (intensityRange > 0) {
    for (let i = 0; i < pointCount; i++) {
      intensities[i] = (intensities[i] - minIntensity) / intensityRange
    }
  } else {
    // If all intensities are the same, set to middle value
    for (let i = 0; i < pointCount; i++) {
      intensities[i] = 0.5
    }
  }

  // Calculate bounding box
  const bounds = new Box3()
  for (let i = 0; i < pointCount; i++) {
    bounds.expandByPoint(
      new Vector3(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
    )
  }

  return {
    pointCount,
    positions,
    intensities,
    bounds,
  }
}

export async function loadBinFile(file: File): Promise<PointCloud> {
  const buffer = await file.arrayBuffer()
  const { pointCount, positions, intensities, bounds } = parseBinFile(buffer)

  return {
    id: uuidv4(),
    fileName: file.name,
    pointCount,
    positions,
    intensities,
    colors: null,
    bounds,
  }
}
