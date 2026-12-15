import { RoundedBox } from '@react-three/drei'
import { useNavigation } from '../../features/navigation/NavigationContext'
import { palette } from './materials'
import { roomLayout, roomSize } from './layout'

function FloorBoards() {
  return (
    <group position={[0, 0.035, 0]}>
      {Array.from({ length: 15 }, (_, index) => (
        <mesh key={index} position={[-5.25 + index * 0.75, 0, 0]} receiveShadow>
          <boxGeometry args={[0.49 + (index > 0 && index < 14 ? 0.22 : 0), 0.025, 9.8]} />
          <meshStandardMaterial color={index % 2 ? '#aab4b3' : '#b8c0be'} roughness={0.88} />
        </mesh>
      ))}
    </group>
  )
}

function Window({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <RoundedBox args={[1.55, 2.15, 0.12]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color="#b9eced" emissive="#69b5bd" emissiveIntensity={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.28, 0.08]}>
        <boxGeometry args={[1.42, 1.42, 0.08]} />
        <meshStandardMaterial color="#6e7778" roughness={0.8} />
      </mesh>
      <mesh position={[0, -1.08, 0.11]}>
        <boxGeometry args={[1.8, 0.12, 0.2]} />
        <meshStandardMaterial color="#e7e9e2" />
      </mesh>
    </group>
  )
}

export function RoomShell() {
  const { state } = useNavigation()
  const showEntrance = state.viewpoint !== 'overview' && state.destination !== 'overview'
  const { width, depth, wallHeight, cutHeight } = roomSize
  const { centerX, width: doorWidth } = roomLayout.entrance
  const westJamb = centerX - doorWidth / 2
  const eastJamb = centerX + doorWidth / 2
  const southSegments = [[-width / 2, westJamb], [eastJamb, width / 2]]

  return (
    <group>
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <boxGeometry args={[width, 0.32, depth]} />
        <meshStandardMaterial color={palette.floor} />
      </mesh>
      <FloorBoards />
      <mesh position={[0, wallHeight / 2, -depth / 2]} receiveShadow>
        <boxGeometry args={[width, wallHeight, 0.18]} />
        <meshStandardMaterial color={palette.teal} roughness={0.92} />
      </mesh>
      <mesh position={[-width / 2, wallHeight / 2, 0]} receiveShadow>
        <boxGeometry args={[0.18, wallHeight, depth]} />
        <meshStandardMaterial color={palette.wall} roughness={0.92} />
      </mesh>
      <mesh position={[width / 2, wallHeight / 2, 0]} receiveShadow>
        <boxGeometry args={[0.18, wallHeight, depth]} />
        <meshStandardMaterial color={palette.wall} roughness={0.92} />
      </mesh>
      <mesh position={[0, wallHeight, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth + 0.32]} />
        <meshStandardMaterial color="#dce1dc" roughness={0.95} />
      </mesh>
      {roomLayout.windows.map((position) => <Window key={position[0]} position={position} />)}
      <group visible={showEntrance}>
        {southSegments.map(([start, end]) => (
          <mesh key={start} position={[(start + end) / 2, cutHeight / 2, depth / 2]}>
            <boxGeometry args={[end - start, cutHeight, 0.18]} />
            <meshStandardMaterial color={palette.wall} />
          </mesh>
        ))}
        <mesh position={[centerX, 0.065, depth / 2 - 0.02]}>
          <boxGeometry args={[doorWidth, 0.055, 0.3]} />
          <meshStandardMaterial color="#ad8966" />
        </mesh>
        <group position={[westJamb, 0, depth / 2]} rotation={[0, 0.85, 0]}>
          <RoundedBox args={[doorWidth, 0.72, 0.1]} position={[doorWidth / 2, 0.4, 0]} radius={0.04} smoothness={3} castShadow>
            <meshStandardMaterial color="#bd9673" />
          </RoundedBox>
        </group>
      </group>
    </group>
  )
}
