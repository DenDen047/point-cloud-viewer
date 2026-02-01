import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js'
import { BufferGeometry, Box3 } from 'three'
import { v4 as uuidv4 } from 'uuid'
import type { PointCloud } from '../../types'

export async function loadPlyFile(file: File): Promise<PointCloud> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (event) => {
      if (!event.target?.result) {
        reject(new Error('Failed to read file'))
        return
      }

      const loader = new PLYLoader()
      const geometry = loader.parse(event.target.result as ArrayBuffer)

      const pointCloud = extractPointCloudFromGeometry(geometry, file.name)
      resolve(pointCloud)
    }

    reader.onerror = () => {
      reject(new Error('Error reading PLY file'))
    }

    reader.readAsArrayBuffer(file)
  })
}

function extractPointCloudFromGeometry(geometry: BufferGeometry, fileName: string): PointCloud {
  const positions = geometry.getAttribute('position')
  const positionsArray = new Float32Array(positions.array)

  // Extract color if available
  let colors: Float32Array | null = null
  const colorAttr = geometry.getAttribute('color')
  if (colorAttr) {
    colors = new Float32Array(colorAttr.array)
  }

  // Extract intensity if available (some PLY files have this)
  let intensities: Float32Array | null = null
  const intensityAttr = geometry.getAttribute('intensity')
  if (intensityAttr) {
    const rawIntensities = new Float32Array(intensityAttr.array)
    // Normalize to 0-1
    let min = Infinity
    let max = -Infinity
    for (let i = 0; i < rawIntensities.length; i++) {
      min = Math.min(min, rawIntensities[i])
      max = Math.max(max, rawIntensities[i])
    }
    const range = max - min
    intensities = new Float32Array(rawIntensities.length)
    if (range > 0) {
      for (let i = 0; i < rawIntensities.length; i++) {
        intensities[i] = (rawIntensities[i] - min) / range
      }
    } else {
      intensities.fill(0.5)
    }
  }

  // Calculate bounding box
  geometry.computeBoundingBox()
  const bounds = geometry.boundingBox || new Box3()

  return {
    id: uuidv4(),
    fileName,
    pointCount: positions.count,
    positions: positionsArray,
    intensities,
    colors,
    bounds,
  }
}
