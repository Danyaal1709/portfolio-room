import type { DesktopProject, Education, ExperienceEntry, SkillGroup } from './desktop'
import type { PersonalObjectCopy, PersonalObjectId } from './personalObjects'
import type { Contacts, PortfolioCopy } from './portfolio'

interface LocalProfile {
  intro: string
  portfolio: PortfolioCopy
  contacts: Contacts
  desktopProjects: Record<string, DesktopProject>
  skillGroups: readonly SkillGroup[]
  desktopExperience: readonly ExperienceEntry[]
  desktopEducation: Education
  personalObjects: Record<PersonalObjectId, PersonalObjectCopy>
}

declare const __LOCAL_PROFILE__: LocalProfile | undefined

export const localProfile = typeof __LOCAL_PROFILE__ === 'undefined' ? undefined : __LOCAL_PROFILE__
