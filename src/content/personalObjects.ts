import { localProfile } from './localProfile'

const demoObjects = {
  golf: {
    label: 'Hatchback-miniatuur',
    title: 'Auto’s',
    text: 'Een schaalmodel op de plank. Selecteer de miniatuur om de vorm en details van dichtbij te zien.',
  },
  gaming: {
    label: 'Handheldconsole',
    title: 'Gaming',
    text: 'Een handheldconsole met twee controllers. Dit voorwerp opent een close-up met een korte kaart.',
  },
  football: {
    label: 'Voetbal',
    title: 'Voetbal',
    text: 'Een voetbal met klassieke vijf- en zeshoekige panelen, gemodelleerd in de scène.',
  },
  cloud: {
    label: 'Serverminiatuur',
    title: 'Software en systemen',
    text: 'Op het bureau staat een klein serverrack met vier verlichte bays.',
  },
}

export type PersonalObjectId = keyof typeof demoObjects
export type ObjectViewpoint = Exclude<PersonalObjectId, 'football'>
export interface PersonalObjectCopy { label: string; title: string; text: string }

export const personalObjects = localProfile?.personalObjects ?? demoObjects

export function isPersonalObject(value: string | null): value is PersonalObjectId {
  return value !== null && Object.hasOwn(personalObjects, value)
}

export function isObjectViewpoint(value: string): value is ObjectViewpoint {
  return value === 'golf' || value === 'gaming' || value === 'cloud'
}
