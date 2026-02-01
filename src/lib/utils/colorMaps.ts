import { Color } from 'three'

/**
 * Maps a normalized intensity value (0-1) to an RGB color using a gradient.
 * Default gradient: Blue -> Cyan -> Green -> Yellow -> Red
 */
export function intensityToColor(intensity: number): Color {
  const color = new Color()
  // HSL mapping: H from 240° (blue) to 0° (red)
  const hue = (1 - intensity) * 0.7 // 0.7 = 252° (blue-ish)
  color.setHSL(hue, 1.0, 0.5)
  return color
}

/**
 * Generate a color array for a set of intensity values
 */
export function generateIntensityColors(intensities: Float32Array): Float32Array {
  const colors = new Float32Array(intensities.length * 3)
  
  for (let i = 0; i < intensities.length; i++) {
    const color = intensityToColor(intensities[i])
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
  }
  
  return colors
}

/**
 * Generate a plain color array (single color for all points)
 */
export function generatePlainColors(count: number, color: Color = new Color(0.9, 0.9, 0.9)): Float32Array {
  const colors = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
  }
  
  return colors
}
