import { RoundedBox } from '@react-three/drei'
import type { RefObject } from 'react'
import { Hotspot } from '../../features/hotspots/Hotspot'
import { useNavigation } from '../../features/navigation/NavigationContext'
import { palette } from './materials'
import { objectPositions, roomLayout } from './layout'
import { ScreenSurface } from '../../features/content/ScreenSurface'
import { TvPresentation } from '../../features/content/TvPresentation'
import { Collectible } from './Collectible'
import { FootballModel, GolfModel, SwitchModel } from './PersonalModels'

function Shelf({ position, width, reserved }: { position: [number, number, number]; width: number; reserved: readonly number[] }) {
  return (
    <group position={position}>
      <RoundedBox args={[width, 0.16, 0.45]} radius={0.05} smoothness={3} castShadow>
        <meshStandardMaterial color={palette.charcoal} />
      </RoundedBox>
      {[...Array(5)].map((_, index) => !reserved.includes(index) && (
        <mesh key={index} position={[(index - 2) * (width - 0.45) / 5, 0.29 + (index % 3) * 0.05, 0]} castShadow>
          <boxGeometry args={[0.2 + (index % 2) * 0.08, 0.42 + (index % 3) * 0.1, 0.28]} />
          <meshStandardMaterial color={index % 2 ? palette.warm : '#b6d6c9'} />
        </mesh>
      ))}
    </group>
  )
}

export function MediaWall({ hotspotLayer, screenLayer, mobile }: {
  hotspotLayer: RefObject<HTMLDivElement | null>
  screenLayer: RefObject<HTMLDivElement | null>
  mobile: boolean
}) {
  const { state, dispatch } = useNavigation()
  const focused = state.viewpoint === 'tv' && state.phase === 'idle'
  const powered = focused && state.panel === 'tv'

  return (
    <group {...roomLayout.tv}>
      <RoundedBox args={[2.9, 0.72, 0.65]} position={[0, 0.42, 0.35]} radius={0.1} smoothness={3} castShadow>
        <meshStandardMaterial color="#554a43" roughness={0.8} />
      </RoundedBox>
      {[-0.89, 0, 0.89].map((x) => (
        <mesh key={x} position={[x, 0.42, 0.68]}>
          <boxGeometry args={[0.83, 0.48, 0.024]} />
          <meshStandardMaterial color="#695951" roughness={0.86} />
        </mesh>
      ))}
      <mesh position={[0, 0.85, 0.51]}>
        <boxGeometry args={[0.95, 0.15, 0.28]} />
        <meshStandardMaterial color={palette.charcoal} />
      </mesh>
      <RoundedBox args={[2.7, 1.65, 0.16]} position={[0, 1.72, 0.55]} radius={0.12} smoothness={4} castShadow>
        <meshStandardMaterial color="#303c45" roughness={0.48} />
      </RoundedBox>
      <mesh position={[0, 1.72, 0.65]}>
        <planeGeometry args={[2.38, 1.34]} />
        <meshStandardMaterial color={powered ? '#123c43' : '#121e28'} roughness={0.55} emissive={powered ? palette.teal : '#000000'} emissiveIntensity={powered ? 0.7 : 0} />
      </mesh>
      <Shelf position={[0.1, 3.1, 0.16]} width={3.5} reserved={[0, 1]} />
      <Shelf position={[0.45, 3.75, 0.16]} width={2.25} reserved={[2, 3]} />
      <Collectible id="golf" position={objectPositions.golf} anchor={[-.11, .17, .14]} portal={hotspotLayer}>
        <GolfModel />
      </Collectible>
      <Collectible id="gaming" position={objectPositions.gaming} anchor={[0, .15, .12]} portal={hotspotLayer}>
        <SwitchModel />
      </Collectible>
      <Collectible id="football" position={[-1.28, .283, 1.04]} anchor={[0, .19, .06]} portal={hotspotLayer}>
        <FootballModel />
      </Collectible>
      {!mobile && (powered ? (
        <ScreenSurface portal={screenLayer} position={[0, 1.72, 0.653]} size={[2.38, 1.34]}>
          <TvPresentation onExit={() => dispatch({ type: 'GO', destination: 'overview' })} />
        </ScreenSurface>
      ) : (
        <Hotspot
          portal={hotspotLayer}
          position={[0, 1.72, 1.1]}
          label={focused ? 'Zet TV aan' : 'Over mij'}
          hint={focused ? 'Start presentatie' : 'Ga naar de TV'}
          onSelect={() => focused ? dispatch({ type: 'OPEN_PANEL', panel: 'tv' }) : dispatch({ type: 'GO', destination: 'tv' })}
        />
      ))}
    </group>
  )
}
