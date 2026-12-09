export type Level = 'Beginner' | 'Intermediate' | 'Advanced'
export type LevelCode = 'B' | 'I' | 'A'
export type ResourceKind = 'official' | 'community' | 'tool'

export interface Topic {
  id: string
  title: string
  level: Level
  summary: string
  minutes: number
}

export interface ResourceLink {
  label: string
  url: string
  kind: ResourceKind
  note?: string
}

export interface LabLink {
  label: string
  url: string
}

export interface CloudComparisonRow {
  capability: string
  aws: string
  azure: string
  gcp: string
}

export interface MilestoneInput {
  id: string
  title: string
  tagline: string
  icon: string
  description: string
  why: string
  prerequisites: string[]
  topics: Array<[string, LevelCode, string]>
  exercises: string[]
  labs: LabLink[]
  miniProjects: string[]
  resources: ResourceLink[]
  videoQuery: string
  cloudComparison?: CloudComparisonRow[]
}

export interface Milestone extends Omit<MilestoneInput, 'topics'> {
  index: number
  topics: Topic[]
  totalMinutes: number
  levelCounts: Record<Level, number>
  nextId?: string
}

export interface Project {
  id: string
  title: string
  level: Level
  problem: string
  technologies: string[]
  prerequisites: string[]
  flow: string[]
  steps: string[]
  expectedOutput: string
  testing: string[]
  deployment: string[]
  githubSearch: string
  skills: string[]
}

export interface ResourceItem {
  id: string
  label: string
  url: string
  kind: ResourceKind
  category: string
  description: string
  milestoneId?: string
}

export interface GlossaryTerm {
  term: string
  category: string
  definition: string
}
