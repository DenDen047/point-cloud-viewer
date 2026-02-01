import { useStore } from '../../store/useStore'

export default function SceneHelpers() {
  const showGrid = useStore((state) => state.settings.showGrid)

  if (!showGrid) return null

  return (
    <group>
      {/* Grid on XY plane (horizontal), 100x100 meters, with divisions every 10 meters */}
      <gridHelper args={[100, 10, 0x444444, 0x222222]} rotation={[-Math.PI / 2, 0, 0]} />
      {/* Axes: RGB = XYZ, 20 meter long */}
      <axesHelper args={[20]} rotation={[-Math.PI / 2, 0, 0]} />
    </group>
  )
}
