import type { Project } from '../types'
import { beginnerProjects } from './beginner'
import { intermediateProjects } from './intermediate'
import { advancedProjects } from './advanced'
import { capstoneProject } from './capstone'

export const projects: Project[] = [
  ...beginnerProjects,
  ...intermediateProjects,
  ...advancedProjects,
  capstoneProject,
]

export const projectById = new Map(projects.map((p) => [p.id, p]))

export const capstone = capstoneProject

export const projectsByLevel = {
  Beginner: beginnerProjects,
  Intermediate: intermediateProjects,
  Advanced: advancedProjects,
}
