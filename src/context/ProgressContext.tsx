import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { milestones, totals } from '../data/milestones'
import { projects } from '../data/projects'
import {
  applyStreak,
  clearLocalProgress,
  emptyProgress,
  loadLocalProgress,
  mergeProgress,
  normalizeProgress,
  saveLocalProgress,
} from '../lib/progressStorage'
import type { ProgressData, Streak, SyncState } from '../lib/progressStorage'
import { supabase } from '../lib/supabase'
import { pct } from '../lib/format'
import type { Level } from '../data/types'
import { useAuth } from './AuthContext'

interface MilestoneProgress {
  done: number
  total: number
  percent: number
  levels: Record<Level, { done: number; total: number }>
}

interface ProgressContextValue {
  data: ProgressData
  streak: Streak
  completedTopicCount: number
  completedProjectCount: number
  overallPercent: number
  milestoneProgress: Record<string, MilestoneProgress>
  levelProgress: Record<Level, { done: number; total: number; percent: number }>
  isTopicComplete: (topicId: string) => boolean
  toggleTopic: (topicId: string) => void
  isProjectComplete: (projectId: string) => boolean
  toggleProject: (projectId: string) => void
  isBookmarked: (resourceId: string) => boolean
  toggleBookmark: (resourceId: string) => void
  resetProgress: () => void
  syncState: SyncState
  syncError: string | null
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

const knownTopicIds = new Set(milestones.flatMap((m) => m.topics.map((t) => t.id)))
const knownProjectIds = new Set(projects.map((p) => p.id))

function milestoneProgressFor(completed: Record<string, boolean>): Record<string, MilestoneProgress> {
  const result: Record<string, MilestoneProgress> = {}
  for (const milestone of milestones) {
    const levels: Record<Level, { done: number; total: number }> = {
      Beginner: { done: 0, total: 0 },
      Intermediate: { done: 0, total: 0 },
      Advanced: { done: 0, total: 0 },
    }
    let done = 0
    for (const topic of milestone.topics) {
      levels[topic.level].total += 1
      if (completed[topic.id]) {
        levels[topic.level].done += 1
        done += 1
      }
    }
    result[milestone.id] = {
      done,
      total: milestone.topics.length,
      percent: pct(done, milestone.topics.length),
      levels,
    }
  }
  return result
}

function levelProgressFor(completed: Record<string, boolean>): ProgressContextValue['levelProgress'] {
  const levels: Record<Level, { done: number; total: number; percent: number }> = {
    Beginner: { done: 0, total: 0, percent: 0 },
    Intermediate: { done: 0, total: 0, percent: 0 },
    Advanced: { done: 0, total: 0, percent: 0 },
  }
  for (const milestone of milestones) {
    for (const topic of milestone.topics) {
      levels[topic.level].total += 1
      if (completed[topic.id]) levels[topic.level].done += 1
    }
  }
  for (const level of Object.keys(levels) as Level[]) {
    levels[level].percent = pct(levels[level].done, levels[level].total)
  }
  return levels
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth()
  const userId = user?.id ?? null
  const [data, setData] = useState<ProgressData>(() => applyStreak(loadLocalProgress()))
  const [hydratedUserId, setHydratedUserId] = useState<string | null>(null)
  const [syncState, setSyncState] = useState<SyncState>('local')
  const [syncError, setSyncError] = useState<string | null>(null)
  const ownerRef = useRef<string | null>(null)
  const lastSavedRef = useRef('')

  useEffect(() => {
    if (authLoading) return
    saveLocalProgress(data, ownerRef.current)
  }, [authLoading, data])

  useEffect(() => {
    if (authLoading) return

    if (!userId) {
      ownerRef.current = null
      setHydratedUserId(null)
      setSyncState('local')
      setSyncError(null)
      setData(applyStreak(loadLocalProgress()))
      return
    }

    if (!supabase) {
      ownerRef.current = userId
      setHydratedUserId(userId)
      setSyncState('local')
      setSyncError(null)
      setData(applyStreak(loadLocalProgress(userId)))
      return
    }

    let cancelled = false
    setSyncState('loading')
    setSyncError(null)
    setHydratedUserId(null)

    void (async () => {
      const localUser = loadLocalProgress(userId)
      const guest = loadLocalProgress()
      const { data: row, error } = await supabase
        .from('roadmap_progress')
        .select('data')
        .eq('user_id', userId)
        .maybeSingle()

      if (cancelled) return

      if (error) {
        ownerRef.current = userId
        setData(applyStreak(mergeProgress(localUser, guest)))
        setHydratedUserId(userId)
        setSyncState('error')
        setSyncError(error.message)
        return
      }

      const remote = (row as { data?: unknown } | null)?.data
      const remoteProgress = remote ? normalizeProgress(remote) : emptyProgress()
      const next = applyStreak(mergeProgress(mergeProgress(remoteProgress, localUser), guest))

      ownerRef.current = userId
      setData(next)
      saveLocalProgress(next, userId)
      lastSavedRef.current = JSON.stringify(next)
      setHydratedUserId(userId)

      const { error: saveError } = await supabase.from('roadmap_progress').upsert({
        user_id: userId,
        data: next,
        updated_at: new Date().toISOString(),
      })

      if (cancelled) return

      if (saveError) {
        lastSavedRef.current = ''
        setSyncState('error')
        setSyncError(saveError.message)
        return
      }

      clearLocalProgress()
      setSyncState('synced')
    })()

    return () => {
      cancelled = true
    }
  }, [authLoading, userId])

  useEffect(() => {
    if (!supabase || !userId || hydratedUserId !== userId) return
    const client = supabase
    const serialized = JSON.stringify(data)
    if (serialized === lastSavedRef.current) return

    const timer = window.setTimeout(() => {
      void client
        .from('roadmap_progress')
        .upsert({
          user_id: userId,
          data,
          updated_at: new Date().toISOString(),
        })
        .then(({ error }) => {
          if (error) {
            lastSavedRef.current = ''
            setSyncState('error')
            setSyncError(error.message)
            return
          }
          lastSavedRef.current = serialized
          setSyncState('synced')
          setSyncError(null)
        })
    }, 700)

    return () => window.clearTimeout(timer)
  }, [data, hydratedUserId, userId])

  const completedTopicCount = useMemo(
    () => Object.keys(data.completedTopics).filter((id) => data.completedTopics[id] && knownTopicIds.has(id)).length,
    [data.completedTopics],
  )

  const completedProjectCount = useMemo(
    () =>
      Object.keys(data.completedProjects).filter((id) => data.completedProjects[id] && knownProjectIds.has(id))
        .length,
    [data.completedProjects],
  )

  const overallPercent = pct(completedTopicCount, totals.topics)
  const milestoneProgress = useMemo(() => milestoneProgressFor(data.completedTopics), [data.completedTopics])
  const levelProgress = useMemo(() => levelProgressFor(data.completedTopics), [data.completedTopics])

  const toggleTopic = useCallback((topicId: string) => {
    setData((prev) => ({
      ...prev,
      completedTopics: { ...prev.completedTopics, [topicId]: !prev.completedTopics[topicId] },
    }))
  }, [])

  const toggleProject = useCallback((projectId: string) => {
    setData((prev) => ({
      ...prev,
      completedProjects: { ...prev.completedProjects, [projectId]: !prev.completedProjects[projectId] },
    }))
  }, [])

  const toggleBookmark = useCallback((resourceId: string) => {
    setData((prev) => {
      const exists = prev.bookmarks.includes(resourceId)
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((id) => id !== resourceId) : [...prev.bookmarks, resourceId],
      }
    })
  }, [])

  const isTopicComplete = useCallback((topicId: string) => Boolean(data.completedTopics[topicId]), [data.completedTopics])
  const isProjectComplete = useCallback(
    (projectId: string) => Boolean(data.completedProjects[projectId]),
    [data.completedProjects],
  )
  const isBookmarked = useCallback((resourceId: string) => data.bookmarks.includes(resourceId), [data.bookmarks])

  const resetProgress = useCallback(() => {
    setData((prev) => ({
      ...prev,
      completedTopics: emptyProgress().completedTopics,
      completedProjects: emptyProgress().completedProjects,
    }))
  }, [])

  const value = useMemo<ProgressContextValue>(
    () => ({
      data,
      streak: data.streak,
      completedTopicCount,
      completedProjectCount,
      overallPercent,
      milestoneProgress,
      levelProgress,
      isTopicComplete,
      toggleTopic,
      isProjectComplete,
      toggleProject,
      isBookmarked,
      toggleBookmark,
      resetProgress,
      syncState,
      syncError,
    }),
    [
      data,
      completedTopicCount,
      completedProjectCount,
      overallPercent,
      milestoneProgress,
      levelProgress,
      isTopicComplete,
      toggleTopic,
      isProjectComplete,
      toggleProject,
      isBookmarked,
      toggleBookmark,
      resetProgress,
      syncState,
      syncError,
    ],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used inside ProgressProvider')
  return context
}
