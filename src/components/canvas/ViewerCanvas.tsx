import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import PointCloudLayer from './PointCloudLayer'
import SceneHelpers from './SceneHelpers'
import ScaleIndicator from './ScaleIndicator'

export default function ViewerCanvas() {
  return (
    <Canvas
      camera={{ position: [10, 10, 10], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      frameloop="demand"
    >
      <color attach="background" args={['#000000']} />
      <ambientLight intensity={0.5} />
      <OrbitControls makeDefault />
      <SceneHelpers />
      <PointCloudLayer />
      <ScaleIndicator />
    </Canvas>
  )
}
