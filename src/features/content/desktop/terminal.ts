import { desktopEducation, desktopExperience, projectEntries, skillGroups } from '../../../content/desktop'

type TerminalResult = { kind: 'clear' } | { kind: 'output'; lines: readonly string[] }

export function runPortfolioCommand(input: string): TerminalResult {
  switch (input.trim().toLowerCase()) {
    case 'clear': return { kind: 'clear' }
    case 'help': return { kind: 'output', lines: [
      'projects   Projectnamen',
      'skills     Technische vaardigheden',
      'experience Werk, stages en co-makers',
      'education  Opleiding en minor',
      'clear      Terminal wissen',
    ] }
    case 'projects': return { kind: 'output', lines: projectEntries.map(([, project]) => `· ${project.title}`) }
    case 'skills': return { kind: 'output', lines: skillGroups.map(({ label, skills }) => `${label}: ${skills.map(({ name }) => name).join(', ')}`) }
    case 'experience': return { kind: 'output', lines: desktopExperience.map(({ organization, role, period }) => `${organization} · ${role} · ${period}`) }
    case 'education': return { kind: 'output', lines: [
      `${desktopEducation.institution} · ${desktopEducation.program}`,
      ...desktopEducation.milestones.map(({ period, title }) => `${period}: ${title}`),
    ] }
    default: return { kind: 'output', lines: ['Onbekend commando. Typ help voor de beschikbare commando’s.'] }
  }
}
