import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Compass, Flame, Layers, ListChecks, Map, Play } from 'lucide-react'
import { ProgressRing } from './ui'
import { useProgress } from '../context/ProgressContext'
import { totals } from '../data/milestones'
import { currentMilestone, nextIncompleteTopic } from '../lib/content'
import { formatLongHours, plural } from '../lib/format'

const stats = [
  { label: 'Milestones', value: String(totals.milestones), icon: Map },
  { label: 'Learning topics', value: String(totals.topics), icon: Layers },
  { label: 'Estimated time', value: formatLongHours(totals.minutes), icon: Clock },
]

export function Hero() {
  const { overallPercent, completedTopicCount, completedProjectCount, data, streak, milestoneProgress } = useProgress()
  const next = nextIncompleteTopic(data.completedTopics)
  const current = currentMilestone(data.completedTopics)
  const startTo = next ? `/milestone/${next.milestone.id}?topic=${next.topic.id}` : '/dashboard'
  const currentProgress = current ? milestoneProgress[current.id] : null

  const scrollToRoadmap = () => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 55% at 78% -10%, rgb(var(--c-accent) / 0.10), transparent 70%), radial-gradient(45% 40% at 10% 0%, rgb(var(--c-accent) / 0.05), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="container-page relative py-14 sm:py-16 lg:py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-[11px] font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Interactive DevOps learning platform
            </div>
            <h1 className="max-w-3xl text-[34px] font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
              Your Journey to Becoming a{' '}
              <span className="text-accent">DevOps Engineer</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted sm:text-base">
              Learn Linux, automation, CI/CD, cloud infrastructure, containers and production engineering through a
              structured, hands-on roadmap.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to={startTo} className="btn-primary">
                {completedTopicCount > 0 ? 'Continue learning' : 'Start learning'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button type="button" onClick={scrollToRoadmap} className="btn-secondary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore roadmap
              </button>
              {overallPercent > 0 && (
                <Link to="/dashboard" className="btn-ghost">
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Progress dashboard
                </Link>
              )}
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
              <span>
                {completedTopicCount} of {totals.topics} topics complete
              </span>
              <span aria-hidden="true">·</span>
              <span>{completedProjectCount} projects finished</span>
              <span aria-hidden="true">·</span>
              <span>
                {totals.beginner} beginner, {totals.intermediate} intermediate, {totals.advanced} advanced topics
              </span>
            </p>
          </div>

          <div className="card relative p-5 shadow-subtle sm:p-6">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Your progress</p>
              <Link to="/dashboard" className="text-[11px] font-medium text-muted transition-colors hover:text-ink">
                View dashboard
              </Link>
            </div>

            <div className="mt-5 flex items-center gap-5 sm:gap-6">
              <ProgressRing percent={overallPercent} size={124} label={`${overallPercent}%`} caption="complete" />
              <dl className="flex-1 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-xs text-muted">Topics done</dt>
                  <dd className="font-mono text-sm tabular-nums text-ink">{completedTopicCount}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-xs text-muted">Remaining</dt>
                  <dd className="font-mono text-sm tabular-nums text-ink">{totals.topics - completedTopicCount}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-xs text-muted">Projects</dt>
                  <dd className="font-mono text-sm tabular-nums text-ink">
                    {completedProjectCount}
                    <span className="text-muted">/20</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 rounded-lg border border-line bg-bg/60 p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                {next ? 'Up next' : 'Roadmap complete'}
              </p>
              {next ? (
                <>
                  <p className="mt-1.5 text-sm font-medium text-ink">{next.topic.title}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Milestone {next.milestone.index + 1} · {next.milestone.title}
                  </p>
                  <Link to={startTo} className="btn-secondary mt-3 w-full">
                    {completedTopicCount > 0 ? 'Continue learning' : 'Start learning'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <div className="mt-1.5">
                  <p className="text-sm font-medium text-ink">You finished every topic.</p>
                  <Link to="/projects?project=capstone" className="btn-secondary mt-3 w-full">
                    Start the capstone
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {streak.current}-day streak
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatLongHours(totals.minutes)} total
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 bg-surface px-4 py-4">
              <stat.icon className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{stat.value}</p>
                <p className="truncate text-[11px] text-muted">{stat.label}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-3 bg-surface px-4 py-4">
            <ListChecks className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">{overallPercent}%</p>
              <p className="text-[11px] text-muted">Completed</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-surface px-4 py-4">
            <Flame className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">
                {streak.current} {plural(streak.current, 'day')}
              </p>
              <p className="text-[11px] text-muted">Learning streak</p>
            </div>
          </div>
        </div>

        {current && currentProgress && (
          <p className="mt-4 text-xs text-muted">
            Current focus: <span className="text-ink">{current.title}</span> — {currentProgress.done}/
            {currentProgress.total} topics complete.
          </p>
        )}
      </div>
    </section>
  )
}
