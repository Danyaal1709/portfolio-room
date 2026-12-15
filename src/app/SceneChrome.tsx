import { useEffect, useRef } from 'react'
import { isObjectViewpoint, personalObjects } from '../content/personalObjects'
import { useNavigation } from '../features/navigation/NavigationContext'

const destinations = [
  { id: 'overview', label: 'Kamer' },
  { id: 'tv', label: 'TV' },
  { id: 'desk', label: 'Bureau' },
] as const

export function SceneChrome({ mobile }: { mobile: boolean }) {
  const { state, dispatch } = useNavigation()
  const traveling = state.phase === 'traveling'
  const activeDestination = state.objectReturn ?? state.destination
  const destinationGroup = activeDestination === 'seated' ? 'desk' : activeDestination
  const objectName = isObjectViewpoint(state.destination) ? personalObjects[state.destination].title : null
  const powerTarget = mobile && !traveling && state.panel === null && (state.viewpoint === 'tv' || state.viewpoint === 'desk')
    ? state.viewpoint : null
  const roomButton = useRef<HTMLButtonElement>(null)
  const activeScreen = useRef(false)

  useEffect(() => {
    if (activeScreen.current && state.destination === 'overview') roomButton.current?.focus({ preventScroll: true })
    activeScreen.current = state.panel === 'tv' || state.destination === 'seated'
  }, [state.destination, state.panel])

  function selectView(destination: (typeof destinations)[number]['id']) {
    if (destination === 'desk' && state.destination === 'seated') return
    if (!traveling && state.viewpoint === destination && destination !== 'overview') {
      if (destination === 'tv') dispatch({ type: 'OPEN_PANEL', panel: 'tv' })
      else dispatch({ type: 'GO', destination: 'seated', openOnArrival: 'computer' })
      return
    }
    dispatch({ type: 'GO', destination })
  }

  return (
    <>
      <div className="room-status" aria-live="polite">
        {objectName ? (traveling ? `Onderweg naar ${objectName}…` : objectName) : traveling ? `Onderweg naar ${state.destination === 'seated' ? 'de computer' : destinationGroup === 'tv' ? 'de TV' : destinationGroup === 'desk' ? 'het bureau' : 'het overzicht'}…` : state.viewpoint === 'overview' ? 'Kamer overzicht' : state.viewpoint === 'tv' ? 'Bij de TV' : state.viewpoint === 'seated' ? 'Aan de computer' : 'Bij het bureau'}
      </div>
      <nav className="room-destinations" aria-label="Bestemmingen">
        {destinations.map(({ id, label }) => (
          <button key={id} ref={id === 'overview' ? roomButton : undefined} type="button" aria-current={destinationGroup === id ? 'location' : undefined} onClick={() => selectView(id)}>{label}</button>
        ))}
        <button type="button" aria-expanded={mobile ? state.panel === 'contact' : undefined} onClick={() => dispatch({ type: 'OPEN_PANEL', panel: 'contact' })}>Contact</button>
      </nav>
      {powerTarget && (
        <button className="room-power button button--primary" type="button" onClick={() => selectView(powerTarget)}>
          {powerTarget === 'tv' ? 'Zet TV aan' : 'Zet computer aan'}
        </button>
      )}
    </>
  )
}
