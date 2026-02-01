import { useStore } from '../../store/useStore'
import { Euler } from 'three'

export default function SceneHelpers() {
  const showGrid = useStore((state) => state.settings.showGrid)

  if (!showGrid) return null

  // X軸周りに-90度回転してXY平面を水平に
  const rotation = new Euler(-Math.PI / 2, 0, 0)

  return (
    <group rotation={rotation}>
      {/* Grid: 100x100 meters, with divisions every 10 meters */}
      <gridHelper args={[100, 10, 0x444444, 0x222222]} />
      {/* Axes: RGB = XYZ, 20 meter long */}
      <axesHelper args={[20]} />
    </group>
  )
}
