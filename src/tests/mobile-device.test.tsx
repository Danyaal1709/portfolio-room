import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { MobileDeviceScreen } from '../app/MobileDeviceScreen'

afterEach(cleanup)

it('provides slideshow controls and a return button in the fullscreen TV', () => {
  const exit = vi.fn()
  render(<MobileDeviceScreen device="tv" ready onExit={exit} />)
  fireEvent.click(screen.getByRole('button', { name: 'Volgende' }))
  expect(screen.getByText('2 / 5')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Terug naar de kamer' }))
  expect(exit).toHaveBeenCalledOnce()
})
