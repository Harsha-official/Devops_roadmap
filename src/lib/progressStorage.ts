import { dayDiff, todayKey } from './format'

export interface Streak {
  current: number
  longest: number
  lastVisit: string
}

export interface ProgressData {
  completedTopics: Record<string, boolean>
  completedProjects: Record<string, boolean>
  bookmarks: string[]
  streak: Streak
}

export type SyncState = 'local' | 'loading' | 'synced' | 'error'

const STORAGE_KEY = 'devops-roadmap-progress-v1'

export function progressStorageKey(userId?: string | null) {
  return userId ? `${STORAGE_KEY}:${userId}` : STORAGE_KEY
}

export function applyStreak(data: ProgressData): ProgressData {
  const today = todayKey()
  const streak = data.streak
  if (!streak.lastVisit) {
    return { ...data, streak: { current: 1, longest: Math.max(1, streak.longest), lastVisit: today } }
  }
  const diff = dayDiff(streak.lastVisit, today)
  if (diff <= 0) {
    return data
  }
  const current = diff === 1 ? streak.current + 1 : 1
  return {
    ...data,
    streak: {
      current,
      longest: Math.max(streak.longest, current),
      lastVisit: today,
    },
  }
}

export function emptyProgress(): ProgressData {
  return {
    completedTopics: {},
    completedProjects: {},
    bookmarks: [],
    streak: { current: 0, longest: 0, lastVisit: '' },
  }
}

export function normalizeProgress(value: unknown): ProgressData {
  const base = emptyProgress()
  if (!value || typeof value !== 'object') return base
  const raw = value as Partial<ProgressData>
  return {
    completedTopics: raw.completedTopics && typeof raw.completedTopics === 'object' ? raw.completedTopics : {},
    completedProjects:
      raw.completedProjects && typeof raw.completedProjects === 'object' ? raw.completedProjects : {},
    bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks.filter((b): b is string => typeof b === 'string') : [],
    streak:
      raw.streak && typeof raw.streak === 'object'
        ? {
            current: Number(raw.streak.current) || 0,
            longest: Number(raw.streak.longest) || 0,
            lastVisit: typeof raw.streak.lastVisit === 'string' ? raw.streak.lastVisit : '',
          }
        : base.streak,
  }
}

export function mergeProgress(base: ProgressData, incoming: ProgressData): ProgressData {
  const completedTopics = { ...base.completedTopics }
  for (const [id, done] of Object.entries(incoming.completedTopics)) {
    if (done) completedTopics[id] = true
  }

  const completedProjects = { ...base.completedProjects }
  for (const [id, done] of Object.entries(incoming.completedProjects)) {
    if (done) completedProjects[id] = true
  }

  const latestStreak = incoming.streak.lastVisit >= base.streak.lastVisit ? incoming.streak : base.streak

  return {
    completedTopics,
    completedProjects,
    bookmarks: [...new Set([...base.bookmarks, ...incoming.bookmarks])],
    streak: {
      current: latestStreak.current,
      longest: Math.max(base.streak.longest, incoming.streak.longest, latestStreak.current),
      lastVisit: latestStreak.lastVisit,
    },
  }
}

export function loadLocalProgress(userId?: string | null): ProgressData {
  if (typeof window === 'undefined') return emptyProgress()
  try {
    const raw = window.localStorage.getItem(progressStorageKey(userId))
    return raw ? normalizeProgress(JSON.parse(raw)) : emptyProgress()
  } catch {
    return emptyProgress()
  }
}

export function saveLocalProgress(data: ProgressData, userId?: string | null): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(progressStorageKey(userId), JSON.stringify(data))
  } catch {
    return
  }
}

export function clearLocalProgress(userId?: string | null): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(progressStorageKey(userId))
  } catch {
    return
  }
}

export const localProgressRepository = {
  load: () => loadLocalProgress(),
  save: (data: ProgressData) => saveLocalProgress(data),
  clear: () => clearLocalProgress(),
}

export const progressRepository = localProgressRepository
