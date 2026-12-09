import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Circle } from 'lucide-react'
import { milestones, totals } from '../data/milestones'
import { LEVELS } from '../data/milestones'
import type { Level } from '../data/types'
import { useProgress } from '../context/ProgressContext'
import { currentMilestone } from '../lib/content'
import { formatDuration, pct } from '../lib/format'
import { MilestoneIcon, SectionHeading } from './ui'
import type { Milestone } from '../data/types'

type LevelFilter = 'All' | Level

const WIDTH = 1180
const HEIGHT = 700

const POINTS: Array<{ x: number; y: number }> = [
  { x: 90, y: 120 },
  { x: 330, y: 95 },
  { x: 570, y: 135 },
  { x: 810, y: 95 },
  { x: 1040, y: 125 },
  { x: 1100, y: 335 },
  { x: 860, y: 360 },
  { x: 620, y: 325 },
  { x: 380, y: 360 },
  { x: 140, y: 335 },
  { x: 210, y: 555 },
  { x: 590, y: 575 },
  { x: 960, y: 550 },
]

function smoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return ''
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y}`
  }
  return d
}

export function Roadmap() {
  const { milestoneProgress, data } = useProgress()
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('All')
  const [techFilter, setTechFilter] = useState<string>('all')

  const current = currentMilestone(data.completedTopics)
  const path = useMemo(() => smoothPath(POINTS), [])

  const nodeStat = (milestone: Milestone) => {
    const progress = milestoneProgress[milestone.id]
    if (levelFilter === 'All') {
      return { percent: progress.percent, label: `${progress.done}/${progress.total} topics` }
    }
    const level = progress.levels[levelFilter]
    return { percent: pct(level.done, level.total), label: `${level.done}/${level.total} ${levelFilter.toLowerCase()}` }
  }

  return (
    <section id="roadmap" className="scroll-mt-20 border-b border-line py-14 sm:py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="The learning journey"
          title="13 checkpoints on one winding road"
          description="Start at Linux and travel through networking, automation, containers, cloud and production engineering. Every checkpoint is clickable and tracks its own progress."
          aside={
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent text-[#04211d]">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                </span>
                Completed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-accent" />
                Current
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-full border border-line bg-surface" />
                Upcoming
              </span>
            </div>
          }
        />

        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="shrink-0 pl-1 text-[11px] font-medium uppercase tracking-wide text-muted">Level</span>
            <div className="flex items-center gap-1">
              {(['All', ...LEVELS] as LevelFilter[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setLevelFilter(level)}
                  className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-ring ${
                    levelFilter === level ? 'bg-accent/15 text-accent' : 'text-muted hover:bg-raised hover:text-ink'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="tech-filter" className="shrink-0 text-[11px] font-medium uppercase tracking-wide text-muted">
              Technology
            </label>
            <select
              id="tech-filter"
              value={techFilter}
              onChange={(event) => setTechFilter(event.target.value)}
              className="h-9 w-full rounded-lg border border-line bg-bg px-2.5 text-xs text-ink focus-ring sm:w-56"
            >
              <option value="all">All technologies</option>
              {milestones.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative mt-6 hidden rounded-xl border border-line bg-surface p-2 lg:block">
          <div className="relative w-full" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d={path}
                fill="none"
                stroke="rgb(var(--c-line))"
                strokeWidth="48"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={path}
                fill="none"
                stroke="rgb(var(--c-bg))"
                strokeWidth="36"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={path}
                fill="none"
                stroke="rgb(var(--c-muted) / 0.45)"
                strokeWidth="2"
                strokeDasharray="1 13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {milestones.map((milestone, index) => {
              const point = POINTS[index]
              const progress = milestoneProgress[milestone.id]
              const stat = nodeStat(milestone)
              const complete = progress.percent === 100
              const isCurrent = current?.id === milestone.id && !complete
              const dimmed = techFilter !== 'all' && techFilter !== milestone.id

              return (
                <div
                  key={milestone.id}
                  className={`absolute -translate-x-1/2 transition-opacity duration-200 ${dimmed ? 'opacity-35' : 'opacity-100'}`}
                  style={{
                    left: `${(point.x / WIDTH) * 100}%`,
                    top: `${((point.y - 32) / HEIGHT) * 100}%`,
                    width: 168,
                  }}
                >
                  <Link
                    to={`/milestone/${milestone.id}`}
                    className="group flex flex-col items-center focus-ring rounded-lg"
                    aria-label={`Milestone ${index + 1}: ${milestone.title}, ${stat.percent}% complete`}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    <span
                      className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all duration-150 group-hover:scale-105 ${
                        complete
                          ? 'border-accent bg-accent text-[#04211d]'
                          : isCurrent
                            ? 'border-accent bg-surface text-accent ring-4 ring-accent/15'
                            : 'border-line bg-surface text-muted group-hover:border-muted/60 group-hover:text-ink'
                      }`}
                    >
                      <MilestoneIcon name={milestone.icon} className="h-6 w-6" />
                      {complete && (
                        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-surface text-accent">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                      {isCurrent && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                          <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
                        </span>
                      )}
                    </span>
                    <span className="mt-2 flex flex-col items-center">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                        {index + 1 < 10 ? `0${index + 1}` : index + 1} · {stat.percent}%
                      </span>
                      <span
                        className={`mt-0.5 line-clamp-2 max-w-[150px] text-center text-[12px] font-medium leading-tight ${
                          isCurrent ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        {milestone.title}
                      </span>
                      <span className="mt-0.5 text-[10px] text-muted">{stat.label}</span>
                    </span>
                  </Link>
                </div>
              )
            })}
          </div>

          <div className="pointer-events-none absolute bottom-3 left-4 hidden items-center gap-2 xl:flex">
            <span className="rounded-full border border-line bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Start · Linux
            </span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            <span className="rounded-full border border-line bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Finish · Production
            </span>
          </div>
        </div>

        <div className="mt-6 lg:hidden">
          <ol className="space-y-0">
            {milestones.map((milestone, index) => {
              const progress = milestoneProgress[milestone.id]
              const stat = nodeStat(milestone)
              const complete = progress.percent === 100
              const isCurrent = current?.id === milestone.id && !complete
              const dimmed = techFilter !== 'all' && techFilter !== milestone.id

              return (
                <li key={milestone.id} className={dimmed ? 'opacity-40' : ''}>
                  <Link
                    to={`/milestone/${milestone.id}`}
                    className="group relative flex gap-4 pb-4 focus-ring rounded-lg"
                    aria-label={`Milestone ${index + 1}: ${milestone.title}, ${stat.percent}% complete`}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    {index < milestones.length - 1 && (
                      <span className="absolute left-[21px] top-11 h-[calc(100%-2.25rem)] w-px bg-line" aria-hidden="true" />
                    )}
                    <span
                      className={`relative z-10 mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        complete
                          ? 'border-accent bg-accent text-[#04211d]'
                          : isCurrent
                            ? 'border-accent bg-surface text-accent ring-4 ring-accent/15'
                            : 'border-line bg-surface text-muted'
                      }`}
                    >
                      {complete ? (
                        <Check className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <MilestoneIcon name={milestone.icon} className="h-5 w-5" />
                      )}
                    </span>
                    <span
                      className={`min-w-0 flex-1 rounded-xl border bg-surface p-4 transition-colors group-hover:border-muted/40 ${
                        isCurrent ? 'border-accent/40' : 'border-line'
                      }`}
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span className="min-w-0">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            Milestone {index + 1}
                          </span>
                          <span className="mt-0.5 block text-sm font-medium leading-snug text-ink">{milestone.title}</span>
                          <span className="mt-1 block text-xs leading-5 text-muted">{milestone.tagline}</span>
                        </span>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                      </span>
                      <span className="mt-3 flex items-center gap-2">
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                          <span
                            className="block h-full rounded-full bg-accent"
                            style={{ width: `${stat.percent}%` }}
                          />
                        </span>
                        <span className="font-mono text-[10px] tabular-nums text-muted">{stat.percent}%</span>
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted">
                        <span>{stat.label}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDuration(milestone.totalMinutes)}</span>
                        {isCurrent && <span className="font-medium text-accent">You are here</span>}
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-1.5">
            <Circle className="h-3 w-3" aria-hidden="true" />
            Progress is saved automatically in this browser. Use the dashboard to reset it.
          </p>
          <p>
            {totals.beginner} beginner · {totals.intermediate} intermediate · {totals.advanced} advanced topics
          </p>
        </div>
      </div>
    </section>
  )
}
