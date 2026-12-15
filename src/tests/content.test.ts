import { describe, expect, it } from 'vitest'
import { contacts, portfolio } from '../content/portfolio'
import { projectEntries, skillGroups } from '../content/desktop'

describe('portfolio content contract', () => {
  it('ships five slides and three example project cases', () => {
    expect(portfolio.slides).toHaveLength(5)
    expect(new Set(projectEntries.map(([id]) => id)).size).toBe(3)
  })

  it('only links skills to projects that exist', () => {
    const ids = new Set(projectEntries.map(([id]) => id))
    for (const { skills } of skillGroups) {
      for (const { project } of skills) {
        if (project) expect(ids.has(project)).toBe(true)
      }
    }
  })

  it('ships without personal contact or CV links', () => {
    expect(contacts).toEqual({})
  })
})
