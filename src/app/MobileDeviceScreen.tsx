import { useEffect, useRef } from 'react'
import { ComputerDesktop } from '../features/content/ComputerDesktop'
import { TvPresentation } from '../features/content/TvPresentation'

export function MobileDeviceScreen({ device, ready, onExit }: {
  device: 'tv' | 'computer'
  ready: boolean
  onExit: () => void
}) {
  const focus = useRef<HTMLElement>(null)

  useEffect(() => {
    focus.current?.focus({ preventScroll: true })
  }, [])

  return (
    <section
      ref={focus}
      tabIndex={-1}
      className="mobile-device"
      role="dialog"
      aria-modal="true"
      aria-label={device === 'tv' ? 'TV op mobiel' : 'Computer op mobiel'}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          onExit()
        }
      }}
    >
      {!ready && (
        <div className="mobile-device__loading">
          <p role="status">Computer wordt geopend…</p>
          <button type="button" className="button button--primary" onClick={onExit}>Terug naar de kamer</button>
        </div>
      )}
      {ready && (
        <div className="mobile-device__content">
          {device === 'tv' ? <TvPresentation scrollable onExit={onExit} /> : <ComputerDesktop onExit={onExit} />}
        </div>
      )}
    </section>
  )
}
