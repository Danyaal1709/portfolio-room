import { RoundedBox } from '@react-three/drei'
import { palette } from './materials'
import { roomLayout } from './layout'

function Leg({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.08, 0.08, 0.48, 8]} />
      <meshStandardMaterial color={palette.charcoal} />
    </mesh>
  )
}

export function Bed() {
  return (
    <group {...roomLayout.bed}>
      <RoundedBox args={[4.4, 0.75, 2.15]} position={[0, 0.65, 0]} radius={0.16} smoothness={3} castShadow>
        <meshStandardMaterial color="#26323a" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.1, 0.28, 1.95]} position={[0, 1.08, 0]} radius={0.13} smoothness={3} castShadow>
        <meshStandardMaterial color={palette.blue} roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[0.4, 1.8, 2.25]} position={[-2.08, 1.25, 0]} radius={0.12} smoothness={3} castShadow>
        <meshStandardMaterial color="#1b252b" />
      </RoundedBox>
      <RoundedBox args={[0.8, 0.22, 0.75]} position={[-1.42, 1.35, -0.46]} radius={0.12} smoothness={3}>
        <meshStandardMaterial color="#bcc8ce" />
      </RoundedBox>
      <RoundedBox args={[0.8, 0.22, 0.75]} position={[-1.42, 1.35, 0.46]} radius={0.12} smoothness={3}>
        <meshStandardMaterial color="#c9d1d1" />
      </RoundedBox>
    </group>
  )
}

export function Sofa() {
  return (
    <group {...roomLayout.sofa}>
      <RoundedBox args={[2.3, 0.72, 1.15]} position={[0, 0.62, 0]} radius={0.18} smoothness={4} castShadow>
        <meshStandardMaterial color={palette.cream} roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[2.3, 1.05, 0.35]} position={[0, 1.18, 0.45]} radius={0.15} smoothness={4} castShadow>
        <meshStandardMaterial color="#ccc4b4" roughness={0.95} />
      </RoundedBox>
      {[-0.45, 0.45].map((x) => (
        <RoundedBox key={x} args={[0.87, 0.15, 0.8]} position={[x, 1, -0.07]} radius={0.07} smoothness={3}>
          <meshStandardMaterial color="#e7ddca" />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.32, 0.9, 1.25]} position={[-1.05, 0.91, 0]} radius={0.14} smoothness={4}>
        <meshStandardMaterial color="#d7cfbf" />
      </RoundedBox>
      <RoundedBox args={[0.32, 0.9, 1.25]} position={[1.05, 0.91, 0]} radius={0.14} smoothness={4}>
        <meshStandardMaterial color="#d7cfbf" />
      </RoundedBox>
      <Leg position={[-0.82, 0.22, -0.35]} />
      <Leg position={[0.82, 0.22, -0.35]} />
    </group>
  )
}

export function Wardrobe() {
  return (
    <group {...roomLayout.wardrobe}>
      <RoundedBox args={[2.6, 3.9, 1.35]} position={[0, 1.95, 0]} radius={0.1} smoothness={3} castShadow>
        <meshStandardMaterial color="#3a474c" roughness={0.72} />
      </RoundedBox>
      <mesh position={[-0.63, 1.95, 0.69]}>
        <planeGeometry args={[1.18, 3.5]} />
        <meshStandardMaterial color="#a9c8c9" metalness={0.24} roughness={0.26} />
      </mesh>
      <mesh position={[0.63, 1.95, 0.69]}>
        <planeGeometry args={[1.18, 3.5]} />
        <meshStandardMaterial color="#91b3b4" metalness={0.24} roughness={0.26} />
      </mesh>
    </group>
  )
}
