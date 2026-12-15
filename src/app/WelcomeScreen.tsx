import { useEffect, useRef } from 'react'
import { welcomeDescription } from '../content/portfolio'

export function WelcomeScreen({ opening, onEnter }: { opening: boolean; onEnter: () => void }) {
  const enterButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    enterButton.current?.focus({ preventScroll: true })
  }, [])

  return (
    <section
      className="welcome"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      aria-describedby="welcome-description welcome-instruction"
      data-opening={opening || undefined}
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          event.preventDefault()
          enterButton.current?.focus({ preventScroll: true })
        }
        if (event.key === 'Escape') event.stopPropagation()
      }}
    >
      <div className="welcome__copy">
        <p className="eyebrow">Interactief 3D-portfolio</p>
        <h1 id="welcome-title">Welkom in mijn kamer.</h1>
        <p id="welcome-description">{welcomeDescription}</p>
        <p id="welcome-instruction">Klik op de TV of computer, of gebruik het menu om direct ergens naartoe te gaan.</p>
        <button ref={enterButton} className="button button--primary" type="button" aria-disabled={opening || undefined} onClick={onEnter}>
          Open de deur <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
