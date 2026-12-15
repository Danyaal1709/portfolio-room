import { describe, expect, it } from 'vitest'
import { runPortfolioCommand } from '../features/content/desktop/terminal'
import { desktopWindows } from '../features/content/desktop/windows'

describe('portfolio terminal and window order', () => {
  it.each([
    [' help ', 'projects'],
    ['PROJECTS', 'Formulierdemo'],
    ['skills', 'React Three Fiber'],
    ['experience', 'Voorbeeldteam'],
    ['education', 'Voorbeeldopleiding'],
    ['projects; whoami', 'Onbekend commando'],
  ])('returns predefined output for %s', (command, expected) => {
    const result = runPortfolioCommand(command)
    expect(result.kind).toBe('output')
    if (result.kind === 'output') expect(result.lines.join('\n')).toContain(expected)
  })

  it('clears only on the exact clear command', () => {
    expect(runPortfolioCommand('clear')).toEqual({ kind: 'clear' })
  })

  it('brings a single instance to front and reveals the prior app on close', () => {
    const initial = desktopWindows(['projects', 'skills'], { type: 'activate', id: 'projects' })
    expect(initial).toEqual(['skills', 'projects'])
    expect(desktopWindows(initial, { type: 'close' })).toEqual(['skills'])
  })
})
