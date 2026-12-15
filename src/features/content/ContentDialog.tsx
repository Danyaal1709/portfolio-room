import { useEffect, useRef, type ReactNode } from 'react'

export function ContentDialog({ title, eyebrow, variant, objectView, onClose, children }: {
  title: string; eyebrow?: string; variant?: 'personal' | 'desk-object'; objectView?: boolean; onClose: () => void; children: ReactNode
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const dialog = dialogRef.current
    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !dialog) return
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      const first = controls[0]
      const last = controls.at(-1)
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', keepFocusInside)
    return () => {
      document.removeEventListener('keydown', keepFocusInside)
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <div className="dialog-backdrop" data-variant={variant} data-object-view={objectView || undefined} role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <header className="dialog__header">
          <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 id="dialog-title">{title}</h2></div>
          <button ref={closeRef} className="icon-button" type="button" onClick={onClose} aria-label="Venster sluiten">Sluiten <span aria-hidden="true">×</span></button>
        </header>
        <div className="dialog__body">{children}</div>
      </section>
    </div>
  )
}
