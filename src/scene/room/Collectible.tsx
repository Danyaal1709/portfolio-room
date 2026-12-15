import { Html } from '@react-three/drei'
import { useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import { isObjectViewpoint, isPersonalObject, personalObjects, type PersonalObjectId } from '../../content/personalObjects'
import { useNavigation } from '../../features/navigation/NavigationContext'
import type { Viewpoint } from '../../features/navigation/state'

type Point = [number, number, number]

export function Collectible({ id, position, anchor, portal, children }: {
  id: PersonalObjectId; position: Point; anchor: Point; portal: RefObject<HTMLDivElement | null>; children: ReactNode
}) {
  const { state, dispatch } = useNavigation()
  const { label } = personalObjects[id]
  const focusOnReturn = useRef<Viewpoint | null>(null)
  const nearbyViewpoint = id === 'cloud' ? 'desk' : 'tv'
  const inViewingArea = state.viewpoint === 'overview' || state.viewpoint === nearbyViewpoint
  const selectable = state.phase === 'idle' && inViewingArea && (state.panel === null || isPersonalObject(state.panel))

  return (
    <group position={position}>
      {children}
      {selectable && (
        <Html center position={anchor} portal={portal as RefObject<HTMLElement>} zIndexRange={[16, 1]}>
          <button
            ref={(button) => {
              if (!button || focusOnReturn.current === null) return
              if (focusOnReturn.current === state.viewpoint) button.focus({ preventScroll: true })
              focusOnReturn.current = null
            }}
            type="button"
            className="collectible-hitbox"
            data-object={id}
            aria-label={label}
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true })
              if (isObjectViewpoint(id)) {
                focusOnReturn.current = state.viewpoint
                dispatch({ type: 'INSPECT_OBJECT', object: id })
              } else dispatch({ type: 'OPEN_PANEL', panel: id })
            }}
          >
            <span aria-hidden="true">{label}</span>
          </button>
        </Html>
      )}
    </group>
  )
}
