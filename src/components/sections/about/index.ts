import { AboutPersonal } from './AboutPersonal'
import { AboutTeam } from './AboutTeam'

export const aboutComponents = {
  'about-personal': AboutPersonal,
  'about-team': AboutTeam,
} as const

export type AboutVariant = keyof typeof aboutComponents

export { AboutPersonal, AboutTeam }
