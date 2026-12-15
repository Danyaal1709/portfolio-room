import { localProfile } from './localProfile'

export const projectCategories = {
  internship: 'Stage',
  work: 'Werk',
  school: 'School & team',
  personal: 'Eigen projecten',
}

export type ProjectId = string

export interface DesktopProject {
  title: string
  category: keyof typeof projectCategories
  period?: string
  organization?: string
  role: string
  objective: string
  contribution: string
  technologies: readonly string[]
  outcome: string
  url?: string
}

const exampleProjects: Record<ProjectId, DesktopProject> = {
  form: {
    title: 'Formulierdemo', category: 'internship',
    role: 'Voorbeeldcase',
    objective: 'Formulierinvoer verwerken.',
    contribution: 'De voorbeeldcase toont invoervelden, validatie en toegankelijke foutmeldingen.',
    technologies: ['React', 'TypeScript'],
    outcome: 'Een voorbeeld van een projectbeschrijving.',
  },
  planner: {
    title: 'Planningsdemo', category: 'school',
    role: 'Voorbeeld van een teamproject',
    objective: 'Taken en deadlines vastleggen.',
    contribution: 'De voorbeeldcase toont hoe je planningsfunctionaliteit beschrijft.',
    technologies: ['TypeScript', 'Datamodellering'],
    outcome: 'Een voorbeeld voor de categorie School & team.',
  },
  room: {
    title: 'Interactieve 3D-kamer', category: 'personal',
    role: 'Portfolio-interface',
    objective: 'Portfolio-inhoud verkennen via interactieve voorwerpen.',
    contribution: 'De kamer gebruikt procedurele modellen, vaste camerastandpunten en toegankelijke scherminterfaces.',
    technologies: ['React', 'React Three Fiber', 'Three.js'],
    outcome: 'De demonstratie die je nu gebruikt.',
  },
}

export interface SkillGroup {
  label: string
  skills: readonly { name: string; context: string; project?: ProjectId }[]
}

export interface ExperienceEntry {
  id: string
  organization: string
  type: string
  role: string
  period: string
  description: string
  projects?: readonly ProjectId[]
}

export interface Education {
  institution: string
  program: string
  period: string
  studyYear: string
  milestones: readonly { period: string; title: string; detail: string }[]
}

export const desktopProjects = localProfile?.desktopProjects ?? exampleProjects
export const projectEntries = Object.entries(desktopProjects)

export const skillGroups: readonly SkillGroup[] = localProfile?.skillGroups ?? [
  { label: 'Frontend', skills: [
    { name: 'React', context: 'Componenten voor formulierinvoer.', project: 'form' },
    { name: 'React Three Fiber', context: 'Een scène met interactieve voorwerpen.', project: 'room' },
  ] },
  { label: 'Programmeertalen', skills: [
    { name: 'TypeScript', context: 'Een datamodel voor taken.', project: 'planner' },
  ] },
]

export const desktopExperience: readonly ExperienceEntry[] = localProfile?.desktopExperience ?? [
  { id: 'example', organization: 'Voorbeeldteam', type: 'Voorbeeldstage', role: 'Ontwikkelaar', period: 'Voorbeeldperiode',
    description: 'Een tijdlijnitem met een gekoppeld project.', projects: ['form'] },
]

export const desktopEducation: Education = localProfile?.desktopEducation ?? {
  institution: 'Voorbeeldopleiding',
  program: 'Softwareontwikkeling',
  period: 'Voorbeeldperiode',
  studyYear: 'Voorbeeld',
  milestones: [
    { period: 'Jaar 1', title: 'Programmeerbeginselen', detail: 'Een voorbeeld van een opleidingsmijlpaal.' },
  ],
}
