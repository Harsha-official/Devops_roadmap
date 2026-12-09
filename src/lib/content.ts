import { curatedLearningVideos } from '../data/learningResources'
import type { SupplementaryVideo } from '../data/learningResources'
import { milestones } from '../data/milestones'
import type { Level, Milestone, ResourceLink, Topic } from '../data/types'

const ROLE: Record<string, string> = {
  linux: 'operate and troubleshoot servers confidently from the command line',
  networking: 'reason about connectivity, DNS, ports and traffic paths',
  scripting: 'automate repetitive operational work reliably',
  git: 'collaborate safely on shared code and infrastructure',
  cicd: 'ship changes automatically with confidence',
  docker: 'package and run applications consistently across environments',
  kubernetes: 'operate resilient containerised workloads at scale',
  aws: 'design and run secure, cost-aware cloud environments',
  terraform: 'provision reproducible infrastructure that teams can review',
  ansible: 'keep server configuration consistent across a fleet',
  monitoring: 'see and understand what production is actually doing',
  devsecops: 'deliver software without weakening security',
  sre: 'keep production reliable and learn from every failure',
}

export interface TopicDetail {
  why: string
  prerequisites: string[]
  subtopics: string[]
  exercise: string
  lab: { label: string; url: string }
  miniProject: string
  officialResources: ResourceLink[]
  videoResources: SupplementaryVideo[]
  otherResources: ResourceLink[]
  position: number
}

export function topicDetail(milestone: Milestone, topic: Topic): TopicDetail {
  const position = milestone.topics.findIndex((t) => t.id === topic.id)
  const previous = position > 0 ? milestone.topics[position - 1] : undefined
  const prerequisites = [...milestone.prerequisites]
  if (previous) prerequisites.push(`Previous topic: ${previous.title}`)
  if (position === 0 && milestone.index > 0) prerequisites.push(`Completed: ${milestones[milestone.index - 1].title}`)

  const next = milestone.topics[position + 1]
  const curated = curatedLearningVideos[milestone.id]
  const topicText = `${topic.title} ${topic.summary}`.toLowerCase()
  const matchedVideos = curated
    ? curated.videos.filter((video) => video.match?.some((keyword) => topicText.includes(keyword))).slice(0, 2)
    : []
  const videoResources = curated ? [...matchedVideos, curated.playlist] : []

  return {
    why: `${topic.summary} This knowledge helps you ${ROLE[milestone.id] ?? 'work effectively with modern infrastructure'}, and it is assumed in later milestones${next ? `, especially ${next.title}` : ''}.`,
    prerequisites,
    subtopics: [
      `Core concepts and terminology behind ${topic.title.toLowerCase()}`,
      `A hands-on walkthrough of ${topic.title.toLowerCase()} in a lab environment`,
      `How to verify, secure and troubleshoot ${topic.title.toLowerCase()} in practice`,
    ],
    exercise: milestone.exercises[position % milestone.exercises.length] ?? milestone.exercises[0] ?? '',
    lab: milestone.labs[position % milestone.labs.length] ?? milestone.labs[0] ?? { label: 'KillerCoda', url: 'https://killercoda.com/' },
    miniProject: milestone.miniProjects[position % milestone.miniProjects.length] ?? milestone.miniProjects[0] ?? '',
    officialResources: milestone.resources.filter((resource) => resource.kind === 'official').slice(0, 2),
    videoResources,
    otherResources: milestone.resources.filter((resource) => resource.kind === 'community').slice(0, 2),
    position: position + 1,
  }
}

export interface FlatTopic {
  milestone: Milestone
  topic: Topic
}

export const learningPath: FlatTopic[] = milestones.flatMap((milestone) =>
  milestone.topics.map((topic) => ({ milestone, topic })),
)

export function nextIncompleteTopic(completed: Record<string, boolean>): FlatTopic | null {
  return learningPath.find(({ topic }) => !completed[topic.id]) ?? null
}

export function currentMilestone(completed: Record<string, boolean>): Milestone | null {
  const next = nextIncompleteTopic(completed)
  return next ? next.milestone : null
}

export function levelLabel(level: Level): string {
  return level
}

export function levelClasses(level: Level): string {
  switch (level) {
    case 'Beginner':
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
    case 'Intermediate':
      return 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400'
    case 'Advanced':
      return 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400'
  }
}

export function levelDot(level: Level): string {
  switch (level) {
    case 'Beginner':
      return 'bg-emerald-500'
    case 'Intermediate':
      return 'bg-sky-500'
    case 'Advanced':
      return 'bg-amber-500'
  }
}
