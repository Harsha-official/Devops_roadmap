import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bookmark,
  BookmarkX,
  Clock,
  ExternalLink,
  Flame,
  FolderGit2,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react'
import { milestones, totals } from '../data/milestones'
import { projects, projectsByLevel } from '../data/projects'
import { resources } from '../data/resources'
import { LEVELS } from '../data/milestones'
import type { Level } from '../data/types'
import { useProgress } from '../context/ProgressContext'
import { currentMilestone, learningPath, nextIncompleteTopic } from '../lib/content'
import { formatLongHours, plural } from '../lib/format'
import { ConfirmDialog, LevelBadge, ProgressRing, SectionHeading } from '../components/ui'

export function DashboardPage() {
  const {
    overallPercent,
    completedTopicCount,
    completedProjectCount,
    milestoneProgress,
    levelProgress,
    streak,
    data,
    isProjectComplete,
    isBookmarked,
    toggleBookmark,
    resetProgress,
  } = useProgress()

  const [resetOpen, setResetOpen] = useState(false)
  const next = nextIncompleteTopic(data.completedTopics)
  const current = currentMilestone(data.completedTopics)

  const remainingMinutes = useMemo(
    () =>
      learningPath
        .filter(({ topic }) => !data.completedTopics[topic.id])
        .reduce((sum, { topic }) => sum + topic.minutes, 0),
    [data.completedTopics],
  )

  const bookmarked = resources.filter((resource) => isBookmarked(resource.id))
  const remainingTopics = totals.topics - completedTopicCount

  const projectLevels = LEVELS.map((level) => {
    const list = projectsByLevel[level]
    const done = list.filter((project) => isProjectComplete(project.id)).length
    return { level: level as Level, done, total: list.length }
  })

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow mb-2">Your learning</p>
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Progress dashboard</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Everything is saved in this browser. Track completed topics, projects, bookmarks and your learning streak.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {next && (
            <Link to={`/milestone/${next.milestone.id}?topic=${next.topic.id}`} className="btn-primary">
              Continue learning
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <button type="button" onClick={() => setResetOpen(true)} className="btn-secondary">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset progress
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <section className="rounded-xl border border-line bg-surface p-5">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <ProgressRing percent={overallPercent} size={132} label={`${overallPercent}%`} caption="complete" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink">Roadmap completion</p>
              <p className="mt-1 text-xs text-muted">
                {completedTopicCount} of {totals.topics} topics · {remainingTopics} remaining
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-line bg-bg/50 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted">Topics done</p>
                  <p className="mt-1 font-mono text-lg tabular-nums text-ink">{completedTopicCount}</p>
                </div>
                <div className="rounded-lg border border-line bg-bg/50 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted">Time remaining</p>
                  <p className="mt-1 font-mono text-lg tabular-nums text-ink">{formatLongHours(remainingMinutes)}</p>
                </div>
                <div className="rounded-lg border border-line bg-bg/50 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted">Projects done</p>
                  <p className="mt-1 font-mono text-lg tabular-nums text-ink">
                    {completedProjectCount}/{projects.length}
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-bg/50 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted">Milestones complete</p>
                  <p className="mt-1 font-mono text-lg tabular-nums text-ink">
                    {milestones.filter((milestone) => milestoneProgress[milestone.id].percent === 100).length}/13
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Progress by level</p>
            <div className="mt-3 space-y-3">
              {LEVELS.map((level) => (
                <div key={level} className="flex items-center gap-3">
                  <span className="w-24 shrink-0">
                    <LevelBadge level={level} />
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${levelProgress[level].percent}%` }} />
                  </div>
                  <span className="w-16 shrink-0 text-right font-mono text-[10px] tabular-nums text-muted">
                    {levelProgress[level].done}/{levelProgress[level].total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-xl border border-line bg-surface p-5">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-accent" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-ink">Learning streak</h2>
            </div>
            <div className="mt-4 flex items-end gap-5">
              <div>
                <p className="font-mono text-3xl tabular-nums text-ink">{streak.current}</p>
                <p className="text-[11px] text-muted">{plural(streak.current, 'day')} current</p>
              </div>
              <div>
                <p className="font-mono text-3xl tabular-nums text-muted">{streak.longest}</p>
                <p className="text-[11px] text-muted">{plural(streak.longest, 'day')} longest</p>
              </div>
            </div>
            <p className="mt-4 text-[11px] leading-5 text-muted">
              Visit and complete at least one topic each day to build the streak. Streaks are stored locally.
            </p>
          </section>

          <section className="rounded-xl border border-line bg-surface p-5">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-accent" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-ink">Current focus</h2>
            </div>
            {current && next ? (
              <>
                <p className="mt-3 text-sm font-medium text-ink">{next.topic.title}</p>
                <p className="mt-1 text-xs text-muted">
                  Milestone {current.index + 1} · {current.title}
                </p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${milestoneProgress[current.id].percent}%` }}
                  />
                </div>
                <Link
                  to={`/milestone/${current.id}?topic=${next.topic.id}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                >
                  Open this topic
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <p className="mt-3 text-sm font-medium text-ink">All 13 milestones are complete.</p>
                <Link to="/projects?project=capstone" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
                  Build the capstone
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </>
            )}
          </section>
        </div>
      </div>

      <section className="mt-8">
        <SectionHeading
          eyebrow="By milestone"
          title="Where you are on the road"
          aside={
            <Link to="/" className="btn-ghost text-xs">
              Open roadmap
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
          {milestones.map((milestone, index) => {
            const progress = milestoneProgress[milestone.id]
            const isCurrent = current?.id === milestone.id
            return (
              <Link
                key={milestone.id}
                to={`/milestone/${milestone.id}`}
                className="flex items-center gap-3 border-b border-line px-4 py-3 transition-colors last:border-b-0 hover:bg-raised focus-ring"
              >
                <span className="w-7 shrink-0 font-mono text-[10px] text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className={`truncate text-[13px] font-medium ${progress.percent === 100 ? 'text-muted' : 'text-ink'}`}>
                      {milestone.title}
                    </span>
                    {isCurrent && (
                      <span className="hidden shrink-0 rounded-full bg-accent/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-accent sm:inline">
                        Current
                      </span>
                    )}
                  </span>
                  <span className="mt-1 flex items-center gap-2">
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                      <span className="block h-full rounded-full bg-accent" style={{ width: `${progress.percent}%` }} />
                    </span>
                  </span>
                </span>
                <span className="w-16 shrink-0 text-right font-mono text-[10px] tabular-nums text-muted">
                  {progress.done}/{progress.total}
                </span>
                <span className="w-9 shrink-0 text-right font-mono text-[10px] tabular-nums text-ink">
                  {progress.percent}%
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="mt-8">
        <SectionHeading eyebrow="Projects" title="Portfolio progress" />
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {projectLevels.map((item) => (
            <Link
              key={item.level}
              to="/projects"
              className="group rounded-xl border border-line bg-surface p-4 transition-colors hover:border-muted/40 focus-ring"
            >
              <div className="flex items-center justify-between gap-2">
                <LevelBadge level={item.level} />
                <FolderGit2 className="h-4 w-4 text-muted" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-lg tabular-nums text-ink">
                {item.done}
                <span className="text-muted">/{item.total}</span>
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${item.total === 0 ? 0 : Math.round((item.done / item.total) * 100)}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-muted">
                {item.level} projects · {item.total - item.done} remaining
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionHeading
          eyebrow="Saved"
          title="Bookmarked resources"
          aside={
            <Link to="/resources" className="btn-ghost text-xs">
              Browse resources
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />
        {bookmarked.length === 0 ? (
          <div className="mt-4 flex flex-col items-start gap-2 rounded-xl border border-dashed border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-muted">
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              No bookmarks yet. Save documentation you want to come back to.
            </div>
            <Link to="/resources" className="btn-secondary text-xs">
              Find resources
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {bookmarked.map((resource) => (
              <li key={resource.id} className="flex items-center gap-3 px-4 py-3">
                <Bookmark className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 flex-1 rounded focus-ring"
                >
                  <span className="block truncate text-[13px] font-medium text-ink">{resource.label}</span>
                  <span className="block truncate text-[11px] text-muted">
                    {resource.category} · {resource.kind === 'official' ? 'Official documentation' : 'Community'}
                  </span>
                </a>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => toggleBookmark(resource.id)}
                  className="btn-icon h-8 w-8"
                  aria-label={`Remove bookmark for ${resource.label}`}
                >
                  <BookmarkX className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <div className="flex items-start gap-2 rounded-xl border border-line bg-surface p-4">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <p className="text-[11px] leading-5 text-muted">
            Remaining learning time is estimated from topic difficulty: 45 minutes beginner, 75 intermediate and 120
            advanced.
          </p>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-line bg-surface p-4">
          <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <p className="text-[11px] leading-5 text-muted">
            Complete the capstone to connect every milestone into one production-style portfolio project.
          </p>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-line bg-surface p-4">
          <Target className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <p className="text-[11px] leading-5 text-muted">
            Progress uses a storage abstraction backed by local storage, ready to be swapped for an account database
            later.
          </p>
        </div>
      </div>

      <ConfirmDialog
        open={resetOpen}
        title="Reset all progress?"
        description="This clears every completed topic and project from this browser. Bookmarks and your learning streak are kept. This action cannot be undone."
        confirmLabel="Reset progress"
        onConfirm={() => {
          resetProgress()
          setResetOpen(false)
        }}
        onCancel={() => setResetOpen(false)}
      />
    </div>
  )
}
