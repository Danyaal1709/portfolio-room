import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useRef } from 'react'
import { CameraRig } from './CameraRig'
import { RoomScene } from './RoomScene'
import { RoomEntry } from './RoomEntry'
import { cameraPresets } from '../features/navigation/presets'
import { useNavigation } from '../features/navigation/NavigationContext'

const { position, fov } = cameraPresets.overview
const initialCamera = { position, fov, near: 0.1, far: 150 }

function ContextLossListener({ onContextLost }: { onContextLost: () => void }) {
  const canvas = useThree((state) => state.gl.domElement)
  useEffect(() => {
    canvas.addEventListener('webglcontextlost', onContextLost)
    return () => canvas.removeEventListener('webglcontextlost', onContextLost)
  }, [canvas, onContextLost])
  return null
}

export type EntryStage = 'welcome' | 'opening' | 'room'

function LandscapeReady({ onReady }: { onReady: () => void }) {
  const nextFrame = useRef<number | null>(null)

  useFrame(({ gl, size, invalidate }) => {
    if (nextFrame.current !== null) return
    const canvas = gl.domElement
    const isLandscape = () => canvas.clientWidth > canvas.clientHeight && canvas.width > canvas.height
    if (size.width <= size.height || !isLandscape()) {
      invalidate()
      return
    }

    // R3F runs useFrame before drawing. Reveal only after this wide frame has rendered.
    nextFrame.current = requestAnimationFrame(() => {
      if (isLandscape()) onReady()
      else {
        nextFrame.current = null
        invalidate()
      }
    })
  })

  useEffect(() => () => {
    if (nextFrame.current !== null) cancelAnimationFrame(nextFrame.current)
    nextFrame.current = null
  }, [])

  return null
}

const desktopDpr: [number, number] = [1, 2]
const portraitDpr: [number, number] = [1, 1.35]
const rotatedMeasurements = { offsetSize: true }

export function RoomCanvas({ reducedMotion, portrait, mobile, rotated, entryStage, onLandscapeReady, onEntered, onContextLost }: {
  reducedMotion: boolean
  portrait: boolean
  mobile: boolean
  rotated: boolean
  entryStage: EntryStage
  onLandscapeReady?: () => void
  onEntered: () => void
  onContextLost: () => void
}) {
  const hotspotLayer = useRef<HTMLDivElement>(null)
  const screenLayer = useRef<HTMLDivElement>(null)
  const { state } = useNavigation()
  const still = entryStage !== 'opening' && state.phase !== 'traveling'

  return (
    <>
      <div className="screen-layer" ref={screenLayer} />
      <div className="hotspot-layer" ref={hotspotLayer} />
      <Canvas
        className="room-canvas"
        camera={initialCamera}
        dpr={mobile ? portraitDpr : desktopDpr}
        resize={rotated ? rotatedMeasurements : undefined}
        frameloop={mobile && still ? 'demand' : 'always'}
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        aria-label="Interactieve, gestileerde 3D-kamer"
      >
        <ContextLossListener onContextLost={onContextLost} />
        <Suspense fallback={null}>
          <RoomScene hotspotLayer={hotspotLayer} screenLayer={screenLayer} portrait={portrait} mobile={mobile} />
          {entryStage === 'room'
            ? <CameraRig reducedMotion={reducedMotion} portrait={portrait} />
            : <RoomEntry opening={entryStage === 'opening'} portrait={portrait} onEntered={onEntered} />}
          {onLandscapeReady && <LandscapeReady onReady={onLandscapeReady} />}
        </Suspense>
      </Canvas>
    </>
  )
}
