import { ContactShadows } from '@react-three/drei'
import type { RefObject } from 'react'
import { Desk } from './room/Desk'
import { CeilingLamp } from './room/CeilingLamp'
import { Bed, Sofa, Wardrobe } from './room/Furniture'
import { MediaWall } from './room/MediaWall'
import { RoomShell } from './room/RoomShell'

export function RoomScene({ hotspotLayer, screenLayer, portrait, mobile }: {
  hotspotLayer: RefObject<HTMLDivElement | null>
  screenLayer: RefObject<HTMLDivElement | null>
  portrait: boolean
  mobile: boolean
}) {
  const shadowSize = portrait ? 512 : 1024
  return (
    <>
      <color attach="background" args={['#07191d']} />
      <hemisphereLight args={['#f5f8ff', '#a8a195', 1.25]} />
      <directionalLight key={shadowSize} position={[4, 9, 6]} intensity={1.45} color="#fff0d9" castShadow shadow-mapSize={[shadowSize, shadowSize]} />
      <pointLight position={[3.5, 2.8, -3.7]} intensity={4} distance={5} color="#9de4db" />
      <RoomShell />
      <CeilingLamp />
      <MediaWall hotspotLayer={hotspotLayer} screenLayer={screenLayer} mobile={mobile} />
      <Desk hotspotLayer={hotspotLayer} screenLayer={screenLayer} mobile={mobile} />
      <Bed />
      <Sofa />
      <Wardrobe />
      <ContactShadows position={[0, 0.07, 0]} opacity={0.28} scale={11} blur={1.7} far={5} frames={1} resolution={portrait ? 256 : 512} />
    </>
  )
}
