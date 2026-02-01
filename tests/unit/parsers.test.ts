import { describe, it, expect } from 'vitest'
import { parseBinFile } from '../../src/lib/parsers/binParser'

describe('BIN Parser', () => {
  it('should parse a valid BIN file with x,y,z,intensity structure', () => {
    // Create a simple test buffer: 2 points
    const buffer = new ArrayBuffer(32) // 2 points * 4 floats * 4 bytes
    const view = new DataView(buffer)
    
    // Point 1: (1.0, 2.0, 3.0, 0.5)
    view.setFloat32(0, 1.0, true)
    view.setFloat32(4, 2.0, true)
    view.setFloat32(8, 3.0, true)
    view.setFloat32(12, 0.5, true)
    
    // Point 2: (4.0, 5.0, 6.0, 0.8)
    view.setFloat32(16, 4.0, true)
    view.setFloat32(20, 5.0, true)
    view.setFloat32(24, 6.0, true)
    view.setFloat32(28, 0.8, true)

    const result = parseBinFile(buffer)

    expect(result.pointCount).toBe(2)
    expect(result.positions.length).toBe(6) // 2 points * 3 coords
    expect(result.positions[0]).toBeCloseTo(1.0)
    expect(result.positions[1]).toBeCloseTo(2.0)
    expect(result.positions[2]).toBeCloseTo(3.0)
    
    expect(result.intensities).toBeDefined()
    expect(result.intensities!.length).toBe(2)
  })

  it('should reject files not divisible by 16 bytes', () => {
    const buffer = new ArrayBuffer(20) // Invalid size
    expect(() => parseBinFile(buffer)).toThrow('Invalid BIN format')
  })

  it('should normalize intensity values to 0-1 range', () => {
    const buffer = new ArrayBuffer(16)
    const view = new DataView(buffer)
    view.setFloat32(0, 0, true)
    view.setFloat32(4, 0, true)
    view.setFloat32(8, 0, true)
    view.setFloat32(12, 100.0, true) // Raw intensity

    const result = parseBinFile(buffer)
    
    expect(result.intensities![0]).toBeGreaterThanOrEqual(0)
    expect(result.intensities![0]).toBeLessThanOrEqual(1)
  })
})
