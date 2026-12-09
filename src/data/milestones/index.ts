import type { Level, LevelCode, Milestone, MilestoneInput, Topic } from '../types'
import { linux } from './linux'
import { networking } from './networking'
import { scripting } from './scripting'
import { git } from './git'
import { cicd } from './cicd'
import { docker } from './docker'
import { kubernetes } from './kubernetes'
import { aws } from './aws'
import { terraform } from './terraform'
import { ansible } from './ansible'
import { monitoring } from './monitoring'
import { devsecops } from './devsecops'
import { sre } from './sre'

export const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced']

const LEVEL_BY_CODE: Record<LevelCode, Level> = {
  B: 'Beginner',
  I: 'Intermediate',
  A: 'Advanced',
}

const MINUTES_BY_LEVEL: Record<Level, number> = {
  Beginner: 45,
  Intermediate: 75,
  Advanced: 120,
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const rawMilestones: MilestoneInput[] = [
  linux,
  networking,
  scripting,
  git,
  cicd,
  docker,
  kubernetes,
  aws,
  terraform,
  ansible,
  monitoring,
  devsecops,
  sre,
]

export const milestones: Milestone[] = rawMilestones.map((input, index) => {
  const topics: Topic[] = input.topics.map(([title, code, summary]) => {
    const level = LEVEL_BY_CODE[code]
    return {
      id: `${input.id}-${slugify(title)}`,
      title,
      level,
      summary,
      minutes: MINUTES_BY_LEVEL[level],
    }
  })

  const levelCounts = { Beginner: 0, Intermediate: 0, Advanced: 0 } as Record<Level, number>
  let totalMinutes = 0
  for (const topic of topics) {
    levelCounts[topic.level] += 1
    totalMinutes += topic.minutes
  }

  return {
    ...input,
    index,
    topics,
    totalMinutes,
    levelCounts,
    nextId: rawMilestones[index + 1]?.id,
  }
})

export const milestoneById = new Map(milestones.map((m) => [m.id, m]))

export const allTopics = milestones.flatMap((m) => m.topics.map((t) => ({ ...t, milestone: m })))

export const totals = {
  milestones: milestones.length,
  topics: milestones.reduce((sum, m) => sum + m.topics.length, 0),
  minutes: milestones.reduce((sum, m) => sum + m.totalMinutes, 0),
  beginner: milestones.reduce((sum, m) => sum + m.levelCounts.Beginner, 0),
  intermediate: milestones.reduce((sum, m) => sum + m.levelCounts.Intermediate, 0),
  advanced: milestones.reduce((sum, m) => sum + m.levelCounts.Advanced, 0),
}
