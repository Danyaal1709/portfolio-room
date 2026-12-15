import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { personalObjects, type PersonalObjectId } from '../content/personalObjects'
import { Panels } from '../features/content/Panels'
import { NavigationProvider, useNavigation } from '../features/navigation/NavigationContext'

afterEach(cleanup)

function ObjectHarness({ id }: { id: PersonalObjectId }) {
  const { dispatch } = useNavigation()
  return (
    <>
      <button type="button" onClick={() => dispatch({ type: 'OPEN_PANEL', panel: id })}>Object</button>
      <Panels />
    </>
  )
}

describe('personal object cards', () => {
  it.each(Object.keys(personalObjects) as PersonalObjectId[])('opens %s and restores focus after Escape', (id) => {
    render(<NavigationProvider><ObjectHarness id={id} /></NavigationProvider>)
    const trigger = screen.getByRole('button', { name: 'Object' })
    trigger.focus()
    fireEvent.click(trigger)
    const card = screen.getByRole('dialog', { name: personalObjects[id].title })
    expect(within(card).getByText(personalObjects[id].text)).toBeVisible()
    const close = within(card).getByRole('button', { name: 'Venster sluiten' })
    expect(close).toHaveFocus()
    fireEvent.keyDown(close, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
