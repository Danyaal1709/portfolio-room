import { RoundedBox } from '@react-three/drei'
import type { RefObject } from 'react'
import { Hotspot } from '../../features/hotspots/Hotspot'
import { useNavigation } from '../../features/navigation/NavigationContext'
import { palette } from './materials'
import { deskChairPosition, deskMonitor, objectPositions, roomLayout } from './layout'
import { ScreenSurface } from '../../features/content/ScreenSurface'
import { ComputerDesktop } from '../../features/content/ComputerDesktop'
import { Collectible } from './Collectible'
import { ServerModel } from './PersonalModels'

function ChairBase() {
  const wheelRadius = 0.105
  const wheelCenterY = 0.15
  const spokeCount = 5

  return (
    <group>
      <mesh position={[0, 0.47, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.095, 0.48, 12]} />
        <meshStandardMaterial color="#55636c" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.29, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.17, 0.12, 12]} />
        <meshStandardMaterial color="#39464e" />
      </mesh>
      {Array.from({ length: spokeCount }, (_, index) => (
        <group key={index} rotation={[0, index * 2 * Math.PI / spokeCount, 0]}>
          <RoundedBox args={[0.13, 0.09, 0.66]} position={[0, 0.29, 0.32]} radius={0.035} smoothness={2} castShadow>
            <meshStandardMaterial color="#485760" roughness={0.75} />
          </RoundedBox>
          <mesh position={[0, 0.233, 0.61]}>
            <boxGeometry args={[0.085, 0.11, 0.12]} />
            <meshStandardMaterial color="#39464e" />
          </mesh>
          {[-0.056, 0.056].map((x) => (
            <mesh key={x} position={[x, wheelCenterY, 0.61]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[wheelRadius, wheelRadius, 0.06, 12]} />
              <meshStandardMaterial color="#202a30" roughness={0.9} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

export function Desk({ hotspotLayer, screenLayer, mobile }: {
  hotspotLayer: RefObject<HTMLDivElement | null>
  screenLayer: RefObject<HTMLDivElement | null>
  mobile: boolean
}) {
  const { state, dispatch } = useNavigation()
  const focused = state.viewpoint === 'desk' && state.phase === 'idle'
  const seating = state.destination === 'seated'
  const powered = seating && state.phase === 'idle'
  const showChair = !seating && state.viewpoint !== 'seated'
  const [screenX, screenY, screenZ] = deskMonitor.screenPosition

  return (
    <group {...roomLayout.desk}>
      <RoundedBox args={[3.2, 0.22, 1.25]} position={[0, 1.26, 0]} radius={0.08} smoothness={3} castShadow>
        <meshStandardMaterial color="#52636c" roughness={0.78} />
      </RoundedBox>
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 0.63, 0]} castShadow>
          <boxGeometry args={[0.16, 1.22, 1.05]} />
          <meshStandardMaterial color="#3a4b55" roughness={0.82} />
        </mesh>
      ))}
      <mesh position={deskMonitor.bezelPosition} castShadow>
        <boxGeometry args={deskMonitor.bezelSize} />
        <meshStandardMaterial color="#354553" roughness={0.55} />
      </mesh>
      <mesh position={deskMonitor.screenPosition}>
        <planeGeometry args={deskMonitor.screenSize} />
        <meshStandardMaterial color={powered ? '#0d3d45' : '#13202d'} roughness={0.55} emissive={powered ? palette.glow : '#000000'} emissiveIntensity={powered ? 0.42 : 0} />
      </mesh>
      <mesh position={[0, 1.46, -0.05]}>
        <cylinderGeometry args={[0.07, 0.09, 0.6, 10]} />
        <meshStandardMaterial color={palette.charcoal} />
      </mesh>
      <mesh position={[0, 1.36, 0.26]}>
        <boxGeometry args={[0.82, 0.04, 0.3]} />
        <meshStandardMaterial color="#3d494c" />
      </mesh>
      <group position={deskChairPosition} visible={showChair}>
        <ChairBase />
        <RoundedBox args={[1.05, 0.28, 1.05]} position={[0, 0.82, 0]} radius={0.12} smoothness={3} castShadow>
          <meshStandardMaterial color="#334047" roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[1.0, 1.45, 0.25]} position={[0, 1.55, 0.35]} radius={0.14} smoothness={3} castShadow>
          <meshStandardMaterial color="#3e4b54" roughness={0.88} />
        </RoundedBox>
      </group>
      {powered && !mobile && (
        <ScreenSurface portal={screenLayer} position={[screenX, screenY, screenZ + 0.003]} size={deskMonitor.screenSize}>
          <ComputerDesktop onExit={() => dispatch({ type: 'GO', destination: 'overview' })} />
        </ScreenSurface>
      )}
      {!mobile && !seating && (
        <Hotspot
          portal={hotspotLayer}
          position={[0, 2.05, 0.5]}
          label={focused ? 'Zet computer aan' : 'Projecten & skills'}
          hint={focused ? 'Open bureaublad' : 'Ga naar het bureau'}
          onSelect={() => focused
            ? dispatch({ type: 'GO', destination: 'seated', openOnArrival: 'computer' })
            : dispatch({ type: 'GO', destination: 'desk' })}
        />
      )}
      <Collectible id="cloud" position={objectPositions.cloud} anchor={[0, .24, .12]} portal={hotspotLayer}>
        <ServerModel />
      </Collectible>
      <Hotspot portal={hotspotLayer} position={[1.15, 1.54, 0.18]} label="Contact" hint="Open contactopties" enabled={!mobile} onSelect={() => dispatch({ type: 'OPEN_PANEL', panel: 'contact' })}>
        <RoundedBox args={[0.36, 0.08, 0.68]} radius={0.08} smoothness={3} rotation={[0, 0, 0.08]} castShadow>
          <meshStandardMaterial color="#132c31" emissive={palette.teal} emissiveIntensity={0.18} />
        </RoundedBox>
      </Hotspot>
    </group>
  )
}
