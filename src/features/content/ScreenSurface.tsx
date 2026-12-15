import { Html } from '@react-three/drei'
import type { ReactNode, RefObject } from 'react'

const canvasWidth = 560
const canvasHeight = 315
const defaultHtmlUnits = 40

export function ScreenSurface({ portal, position, size, children }: {
  portal: RefObject<HTMLDivElement | null>
  position: [number, number, number]
  size: [number, number]
  children: ReactNode
}) {
  const target = portal as RefObject<HTMLElement>

  return (
    <Html
      transform
      occlude="blending"
      wrapperClass="screen-projection"
      portal={target}
      position={position}
      scale={[size[0] * defaultHtmlUnits / canvasWidth, size[1] * defaultHtmlUnits / canvasHeight, 1]}
      zIndexRange={[32, 24]}
    >
      <div className="physical-screen" style={{ width: canvasWidth, height: canvasHeight }}>{children}</div>
    </Html>
  )
}
