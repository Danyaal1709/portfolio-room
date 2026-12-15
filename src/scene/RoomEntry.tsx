import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Group, MathUtils, PerspectiveCamera, Vector3 } from 'three'
import { cameraPresets, portraitCameraPresets } from '../features/navigation/presets'

const doorway = { x: -1.85, z: 8.42, width: 2.16, height: 3.55 }
const hingeX = doorway.x - doorway.width / 2
const wallWidth = 12
const wallHeight = 7
const duration = 0.94
const desktopOverview = cameraPresets.overview
const desktopPosition = new Vector3(...desktopOverview.position)
const desktopLookAt = new Vector3(...desktopOverview.target)
const portraitOverview = portraitCameraPresets.overview
const portraitPosition = new Vector3(...portraitOverview.position)
const portraitLookAt = new Vector3(...portraitOverview.target)

export function RoomEntry({ opening, portrait, onEntered }: { opening: boolean; portrait: boolean; onEntered: () => void }) {
  const door = useRef<Group>(null)
  const elapsed = useRef(0)
  const position = useRef(new Vector3())
  const lookAt = useRef(new Vector3())

  useFrame(({ camera, size }, delta) => {
    if (elapsed.current === duration || size.height === 0) return
    if (opening) elapsed.current = Math.min(duration, elapsed.current + delta)
    const progress = elapsed.current / duration
    const travel = MathUtils.smoothstep(progress, 0.19, 1)
    const wide = MathUtils.smoothstep(size.width / size.height, 0.95, 1.5)
    const offset = 1.91 * wide
    const depth = MathUtils.lerp(5.95, 4.07, wide)

    position.current.set(doorway.x - offset, 2.36, doorway.z + depth).lerp(portrait ? portraitPosition : desktopPosition, travel)
    if (portrait) {
      // Move through the doorway before turning left toward the portrait overview.
      position.current.x = MathUtils.lerp(doorway.x - offset, portraitPosition.x, travel ** 3)
    }
    lookAt.current.set(doorway.x - offset, MathUtils.lerp(0.61, 1.96, wide), doorway.z).lerp(portrait ? portraitLookAt : desktopLookAt, travel)
    camera.position.copy(position.current)
    camera.lookAt(lookAt.current)
    if (camera instanceof PerspectiveCamera) {
      camera.fov = portrait ? MathUtils.lerp(desktopOverview.fov, portraitOverview.fov, travel) : desktopOverview.fov
      camera.updateProjectionMatrix()
    }

    if (door.current) door.current.rotation.y = MathUtils.smoothstep(progress, 0, 0.66) * 1.7
    if (progress === 1) onEntered()
  })

  return (
    <group position={[doorway.x, 0, doorway.z]}>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * (wallWidth + doorway.width) / 2, 0, 0]}>
          <mesh position={[0, wallHeight / 2, 0]}>
            <boxGeometry args={[wallWidth, wallHeight, 0.24]} />
            <meshStandardMaterial color="#858b80" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.08, 0.146]}>
            <boxGeometry args={[wallWidth, 0.16, 0.065]} />
            <meshStandardMaterial color="#455651" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, (wallHeight + doorway.height) / 2, 0]}>
        <boxGeometry args={[doorway.width, wallHeight - doorway.height, 0.24]} />
        <meshStandardMaterial color="#858b80" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.07, 1.23]}>
        <boxGeometry args={[28, 0.14, 9.25]} />
        <meshStandardMaterial color="#737a70" roughness={0.94} />
      </mesh>

      {[-1, 1].map((side) => (
        <RoundedBox key={side} position={[side * doorway.width / 2, doorway.height / 2, 0.078]} args={[0.17, doorway.height + 0.11, 0.32]} radius={0.025} smoothness={2}>
          <meshStandardMaterial color="#38524d" />
        </RoundedBox>
      ))}
      <RoundedBox position={[0, doorway.height, 0.078]} args={[doorway.width + 0.17, 0.17, 0.32]} radius={0.025} smoothness={2}>
        <meshStandardMaterial color="#38524d" />
      </RoundedBox>
      <mesh position={[0, 0.035, 0.045]}>
        <boxGeometry args={[doorway.width, 0.07, 0.33]} />
        <meshStandardMaterial color="#4d5c51" />
      </mesh>

      <group ref={door} position={[hingeX - doorway.x + 0.105, 0, 0.048]}>
        <RoundedBox position={[0.975, 1.78, 0]} args={[1.95, 3.40, 0.12]} radius={0.04} smoothness={2}>
          <meshStandardMaterial color="#316a64" roughness={0.78} />
        </RoundedBox>
        {[[2.50, 1.32], [1.01, 0.97]].map(([y, height]) => (
          <group key={y} position={[0.92, y, 0.062]}>
            <RoundedBox args={[1.43, height, 0.066]} radius={0.038} smoothness={2}>
              <meshStandardMaterial color="#214d49" />
            </RoundedBox>
            <RoundedBox position={[0, 0, 0.037]} args={[1.27, height - 0.16, 0.035]} radius={0.022} smoothness={2}>
              <meshStandardMaterial color="#3b756d" />
            </RoundedBox>
          </group>
        ))}
        <RoundedBox position={[1.74, 1.59, 0.082]} args={[0.12, 0.27, 0.075]} radius={0.033} smoothness={2}>
          <meshStandardMaterial color="#a47e50" roughness={0.52} />
        </RoundedBox>
        <RoundedBox position={[1.654, 1.64, 0.15]} args={[0.27, 0.065, 0.075]} radius={0.025} smoothness={2}>
          <meshStandardMaterial color="#e2b87a" roughness={0.42} />
        </RoundedBox>
      </group>
    </group>
  )
}
