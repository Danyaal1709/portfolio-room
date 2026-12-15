import { Html } from '@react-three/drei'
import type { ReactNode, RefObject } from 'react'

export function Hotspot({ label, hint, onSelect, position, children, portal, enabled = true }: { label: string; hint: string; onSelect: () => void; position: [number, number, number]; children?: ReactNode; portal: RefObject<HTMLDivElement | null>; enabled?: boolean }) {
  return (
    <group position={position}>
      {children}
      {enabled && <Html center portal={portal as RefObject<HTMLElement>} zIndexRange={[20, 0]}>
        <button className="hotspot" type="button" onClick={onSelect} aria-label={`${label}: ${hint}`}>
          <span className="hotspot__pulse" aria-hidden="true" />
          <span className="hotspot__copy"><strong>{label}</strong><small>{hint}</small></span>
        </button>
      </Html>}
    </group>
  )
}
