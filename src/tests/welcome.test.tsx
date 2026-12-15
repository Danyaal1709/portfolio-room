import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../app/App'

vi.mock('../scene/RoomCanvas', () => ({
  RoomCanvas: ({ reducedMotion, onContextLost, entryStage, onEntered, onLandscapeReady }: {
    reducedMotion: boolean; onContextLost: () => void; entryStage: string; onEntered: () => void; onLandscapeReady?: () => void
  }) => (
    <>
      <button type="button" onClick={onContextLost}>{reducedMotion ? 'Vaste camera' : 'Test canvas'}</button>
      {onLandscapeReady && <button type="button" onClick={onLandscapeReady}>Eerste brede frame simuleren</button>}
      {entryStage === 'opening' && <button type="button" onClick={onEntered}>Aankomst simuleren</button>}
    </>
  ),
}))

const webglCanvas: { getContext(contextId: 'webgl2'): WebGL2RenderingContext | null } = HTMLCanvasElement.prototype

beforeEach(() => {
  vi.stubGlobal('WebGL2RenderingContext', vi.fn())
  vi.stubGlobal('matchMedia', vi.fn((query: string) => ({ matches: query === '(prefers-reduced-motion: reduce)' })))
  vi.spyOn(webglCanvas, 'getContext').mockReturnValue({} as WebGL2RenderingContext)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  window.history.replaceState(null, '', '/')
})

const welcome = () => screen.getByRole('dialog', { name: 'Welkom in mijn kamer.' })
const enter = () => within(welcome()).getByRole('button', { name: 'Open de deur' })
const room = () => screen.getByRole('main', { name: 'Portfolio Room' })

describe('3D portfolio entry', () => {
  it('starts on the welcome screen and keeps keyboard focus and Escape in the introduction', async () => {
    render(<App />)
    await screen.findByRole('button', { name: 'Vaste camera' })
    expect(room()).toHaveAttribute('inert')
    expect(welcome()).toHaveAttribute('aria-modal', 'true')
    expect(enter()).toHaveFocus()
    fireEvent.keyDown(enter(), { key: 'Tab', shiftKey: true })
    fireEvent.keyDown(enter(), { key: 'Escape' })
    expect(enter()).toHaveFocus()
    expect(room()).toHaveAttribute('inert')
  })

  it('unlocks the same room and moves focus there, then shows the welcome again on a fresh page mount', async () => {
    const page = render(<App />)
    await screen.findByRole('navigation', { name: 'Bestemmingen' })
    fireEvent.click(enter())
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(room()).not.toHaveAttribute('inert')
    expect(room()).toHaveFocus()
    expect(screen.getByText('Kamer overzicht')).toBeInTheDocument()

    page.unmount()
    render(<App />)
    expect(welcome()).not.toHaveAttribute('inert')
    expect(room()).toHaveAttribute('inert')
  })

  it('keeps the room inert until the door animation lands at the overview', async () => {
    vi.mocked(window.matchMedia).mockReturnValue({ matches: false } as MediaQueryList)
    render(<App />)
    fireEvent.click(enter())
    expect(welcome()).toHaveAttribute('data-opening', 'true')
    expect(enter()).toHaveAttribute('aria-disabled', 'true')
    expect(room()).toHaveAttribute('inert')
    fireEvent.keyDown(enter(), { key: 'Escape' })
    expect(room()).toHaveAttribute('inert')

    fireEvent.click(await screen.findByRole('button', { name: 'Aankomst simuleren' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(room()).not.toHaveAttribute('inert')
    expect(room()).toHaveFocus()
  })

  it('opens the door in a rotated landscape layout after mobile confirmation', async () => {
    vi.mocked(window.matchMedia).mockImplementation((query) => ({
      matches: query.startsWith('(max-width: 700px)'),
    }) as MediaQueryList)
    render(<App />)
    await screen.findByRole('button', { name: 'Test canvas' })
    fireEvent.click(enter())
    const confirmation = screen.getByRole('button', { name: 'Oké' })
    expect(confirmation).toHaveFocus()
    expect(room()).toHaveAttribute('inert')
    expect(screen.queryByRole('button', { name: 'Aankomst simuleren' })).not.toBeInTheDocument()

    fireEvent.click(confirmation)
    expect(room().closest('.app-shell__surface')).toHaveAttribute('data-rotated')
    expect(screen.getByRole('status')).toHaveTextContent('Kamer openen')
    expect(screen.queryByRole('button', { name: 'Aankomst simuleren' })).not.toBeInTheDocument()
    fireEvent.click(await screen.findByRole('button', { name: 'Eerste brede frame simuleren' }))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    fireEvent.click(await screen.findByRole('button', { name: 'Aankomst simuleren' }))
    expect(screen.queryByRole('button', { name: 'Oké' })).not.toBeInTheDocument()
    expect(room()).not.toHaveAttribute('inert')
  })

  it('switches an open room to landscape when the viewport becomes narrow', async () => {
    let narrow = false
    vi.mocked(window.matchMedia).mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)' || (narrow && query.startsWith('(max-width: 700px)')),
    }) as MediaQueryList)
    const page = render(<App />)
    await screen.findByRole('navigation', { name: 'Bestemmingen' })
    fireEvent.click(enter())

    narrow = true
    page.rerender(<App />)
    expect(room().closest('.app-shell__surface')).toHaveAttribute('data-rotated')
    expect(screen.queryByRole('button', { name: 'Oké' })).not.toBeInTheDocument()
    fireEvent.click(await screen.findByRole('button', { name: 'Eerste brede frame simuleren' }))
    expect(room()).not.toHaveAttribute('inert')
    expect(screen.getByText('Kamer overzicht')).toBeInTheDocument()

    narrow = false
    page.rerender(<App />)
    expect(room().closest('.app-shell__surface')).not.toHaveAttribute('data-rotated')
  })

  it('loads the regular 3D entry on the old 2D URL without exposing a mode switch', async () => {
    window.history.replaceState(null, '', '/2d')
    render(<App />)
    expect(welcome()).toBeInTheDocument()
    fireEvent.click(enter())
    const menu = await screen.findByRole('navigation', { name: 'Bestemmingen' })
    expect(within(menu).getAllByRole('button').map((button) => button.textContent)).toEqual(['Kamer', 'TV', 'Bureau', 'Contact'])
    expect(screen.queryByRole('main', { name: 'Portfolio zonder 3D' })).not.toBeInTheDocument()
  })

  it('shows a focused compatibility message and a retry action when WebGL is unavailable', () => {
    vi.mocked(webglCanvas.getContext).mockReturnValue(null)
    render(<App />)
    expect(screen.getByRole('heading', { name: 'De 3D-kamer is niet beschikbaar.' })).toHaveFocus()
    expect(screen.getByRole('button', { name: 'Probeer opnieuw' })).toBeVisible()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('replaces the interactive room with the compatibility message after context loss', async () => {
    render(<App />)
    fireEvent.click(enter())
    fireEvent.click(await screen.findByRole('button', { name: 'Vaste camera' }))
    expect(screen.getByRole('heading', { name: 'De 3D-kamer is niet beschikbaar.' })).toHaveFocus()
    expect(screen.queryByRole('navigation', { name: 'Bestemmingen' })).not.toBeInTheDocument()
  })
})
