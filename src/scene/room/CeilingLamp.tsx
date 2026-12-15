import { roomSize } from './layout'

export function CeilingLamp() {
  return (
    <group position={[0, roomSize.wallHeight, 0]}>
      <mesh position={[0, -0.035, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.09, 24]} />
        <meshStandardMaterial color="#394549" roughness={0.75} />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.39, 0.56, 0.16, 32]} />
        <meshStandardMaterial color="#687779" roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.5, 0.49, 0.045, 32]} />
        <meshStandardMaterial color="#fff4dd" emissive="#ffd39a" emissiveIntensity={0.85} />
      </mesh>
      <pointLight position={[0, -1.55, 0]} intensity={6} distance={7} color="#ffcc93" />
    </group>
  )
}
