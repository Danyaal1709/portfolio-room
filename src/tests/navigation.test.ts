import { describe, expect, it } from 'vitest'
import { initialNavigationState, navigationReducer } from '../features/navigation/state'

describe('navigation reducer', () => {
  it.each(['golf', 'gaming', 'cloud'] as const)('travels to %s, then returns to the previous room viewpoint', (object) => {
    const desk = navigationReducer(navigationReducer(initialNavigationState, { type: 'GO', destination: 'desk' }), { type: 'ARRIVE', destination: 'desk' })
    const inspecting = navigationReducer(desk, { type: 'INSPECT_OBJECT', object })
    expect(inspecting).toMatchObject({ destination: object, phase: 'traveling', panel: null, pendingPanel: object })
    const arrived = navigationReducer(inspecting, { type: 'ARRIVE', destination: object })
    expect(arrived).toMatchObject({ viewpoint: object, phase: 'idle', panel: object })
    const returning = navigationReducer(arrived, { type: 'ESCAPE' })
    expect(returning).toMatchObject({ destination: 'desk', phase: 'traveling', panel: null })
    expect(navigationReducer(returning, { type: 'ARRIVE', destination: 'desk' })).toEqual(desk)
  })

  it('travels to a destination and opens requested content only on arrival', () => {
    const traveling = navigationReducer(initialNavigationState, { type: 'GO', destination: 'tv', openOnArrival: 'tv' })
    expect(traveling).toMatchObject({ destination: 'tv', phase: 'traveling', panel: null, pendingPanel: 'tv' })
    const arrived = navigationReducer(traveling, { type: 'ARRIVE', destination: 'tv' })
    expect(arrived).toMatchObject({ viewpoint: 'tv', phase: 'idle', panel: 'tv', pendingPanel: null })
  })

  it('ignores a stale arrival after navigation is interrupted', () => {
    const toTv = navigationReducer(initialNavigationState, { type: 'GO', destination: 'tv' })
    const toDesk = navigationReducer(toTv, { type: 'GO', destination: 'desk' })
    expect(navigationReducer(toDesk, { type: 'ARRIVE', destination: 'tv' })).toEqual(toDesk)
  })

  it('Escape turns the device off and returns directly to overview', () => {
    const seated = { ...initialNavigationState, viewpoint: 'seated' as const, destination: 'seated' as const, panel: 'computer' as const }
    const closed = navigationReducer(seated, { type: 'ESCAPE' })
    expect(closed).toMatchObject({ panel: null, destination: 'overview', phase: 'traveling' })
  })

  it('powers on the computer only after seating and resumes it after closing Contact', () => {
    const atDesk = { ...initialNavigationState, viewpoint: 'desk' as const, destination: 'desk' as const }
    const sitting = navigationReducer(atDesk, { type: 'GO', destination: 'seated', openOnArrival: 'computer' })
    expect(sitting).toMatchObject({ viewpoint: 'desk', destination: 'seated', phase: 'traveling', panel: null })
    const seated = navigationReducer(sitting, { type: 'ARRIVE', destination: 'seated' })
    expect(seated).toMatchObject({ viewpoint: 'seated', phase: 'idle', panel: 'computer' })
    expect(navigationReducer(seated, { type: 'ARRIVE', destination: 'seated' })).toBe(seated)
    const contact = navigationReducer(seated, { type: 'OPEN_PANEL', panel: 'contact' })
    expect(navigationReducer(contact, { type: 'ESCAPE' })).toEqual(seated)
  })

  it('cancels the seated arrival when the visitor heads back to the room mid-transition', () => {
    const atDesk = { ...initialNavigationState, viewpoint: 'desk' as const, destination: 'desk' as const }
    const sitting = navigationReducer(atDesk, { type: 'GO', destination: 'seated', openOnArrival: 'computer' })
    const returning = navigationReducer(sitting, { type: 'ESCAPE' })
    expect(navigationReducer(returning, { type: 'ARRIVE', destination: 'seated' })).toEqual(returning)
    expect(navigationReducer(returning, { type: 'ARRIVE', destination: 'overview' })).toEqual(initialNavigationState)
  })

  it('Escape closes the contact dialog at the current viewpoint', () => {
    const atDesk = { ...initialNavigationState, viewpoint: 'desk' as const, destination: 'desk' as const, panel: 'contact' as const }
    expect(navigationReducer(atDesk, { type: 'ESCAPE' })).toMatchObject({ panel: null, destination: 'desk', phase: 'idle' })
  })

  it('opens requested content immediately when already at its viewpoint', () => {
    const atTv = { ...initialNavigationState, viewpoint: 'tv' as const, destination: 'tv' as const }
    expect(navigationReducer(atTv, { type: 'GO', destination: 'tv', openOnArrival: 'tv' })).toMatchObject({
      phase: 'idle', panel: 'tv', pendingPanel: null,
    })
  })
})
