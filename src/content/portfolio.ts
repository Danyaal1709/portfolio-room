import { localProfile } from './localProfile'

type Slide = {
  label: string
  title: string
} & (
  | { kind: 'intro'; summary: string; facts: readonly string[] }
  | { kind: 'education'; milestones: readonly { year: string; detail: string }[]; areas: readonly { label: string; detail: string }[] }
  | { kind: 'experience'; entries: readonly { context: string; title: string; contribution: string }[]; otherRoles: readonly { title: string; detail: string }[] }
  | { kind: 'projects'; previews: readonly { name: string; summary: string; toolkit: string }[] }
  | { kind: 'ambition'; interests: string; direction: string; next: string }
)

export interface PortfolioCopy {
  slides: readonly Slide[]
}

interface ContactLink {
  label: string
  href: string
}

export interface Contacts {
  linkedin?: ContactLink
  email?: ContactLink
  phone?: ContactLink
  cv?: ContactLink & { filename: string }
}

const demo: PortfolioCopy = {
  slides: [
    {
      kind: 'intro',
      label: 'Even voorstellen',
      title: 'Welkom in Portfolio Room',
      summary: 'Deze interactieve ruimte toont hoe een portfolio in een 3D-scène kan worden gepresenteerd.',
      facts: ['Portfolio Room', 'Voorbeeldweergave', 'Interactieve 3D-ruimte'],
    },
    {
      kind: 'education',
      label: 'Opleiding',
      title: 'Technische ontwikkeling',
      milestones: [
        { year: '1', detail: 'Programmeerbeginselen' },
        { year: '2', detail: 'Webapplicaties' },
        { year: '3', detail: 'Software testen' },
      ],
      areas: [
        { label: 'Frontend', detail: 'React · TypeScript' },
        { label: 'Testen', detail: 'Vitest · Testing Library' },
        { label: '3D', detail: 'Three.js · React Three Fiber' },
      ],
    },
    {
      kind: 'experience',
      label: 'Ervaring',
      title: 'Voorbeeld van een tijdlijn',
      entries: [
        { context: 'Voorbeeldstage', title: 'Voorbeeldteam', contribution: 'Een webformulier ontwikkelen en testen.' },
      ],
      otherRoles: [{ title: 'Samenwerken', detail: 'Wijzigingen bespreken en toetsen.' }],
    },
    {
      kind: 'projects',
      label: 'Projecten',
      title: 'Voorbeeldprojecten',
      previews: [
        { name: 'Formulierdemo', summary: 'Een voorbeeldcase voor formulierinvoer.', toolkit: 'React · TypeScript' },
        { name: 'Interactieve 3D-kamer', summary: 'Een kamer met vaste camerastandpunten.', toolkit: 'Three.js · React Three Fiber' },
      ],
    },
    {
      kind: 'ambition',
      label: 'Verder verkennen',
      title: 'Van idee naar toepassing',
      interests: 'Interfaces ontwerpen die helder en toegankelijk zijn.',
      direction: 'Applicaties opdelen in onderdelen die goed te onderhouden zijn.',
      next: 'Bekijk de voorbeeldcases op de computer in de kamer.',
    },
  ],
}

export const welcomeDescription = localProfile?.intro ?? 'Welkom bij Portfolio Room. Verken de interactieve kamer en bekijk de voorbeeldpresentatie en projecten.'
export const portfolio = localProfile?.portfolio ?? demo
export const contacts: Contacts = localProfile?.contacts ?? {}
