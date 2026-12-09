import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clock,
  FlaskConical,
  FolderGit2,
  Layers,
  Search,
  Wrench,
} from 'lucide-react'
import { LEVELS, milestoneById, milestones } from '../data/milestones'
import type { Level } from '../data/types'
import { useProgress } from '../context/ProgressContext'
import { topicDetail } from '../lib/content'
import { formatDuration, pct } from '../lib/format'
import { LevelBadge, MilestoneIcon, ProgressRing } from '../components/ui'
import { TopicAccordion } from '../components/TopicAccordion'

type LevelFilter = 'All' | Level

export function MilestonePage() {
  const { id } = useParams<{ id: string }>()
  const milestone = id ? milestoneById.get(id) : undefined
  const { milestoneProgress, isTopicComplete, toggleTopic } = useProgress()
  const [searchParams] = useSearchParams()
  const topicParam = searchParams.get('topic')

  const [levelFilter, setLevelFilter] = useState<LevelFilter>('All')
  const [query, setQuery] = useState('')
  const [openIds, setOpenIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    setLevelFilter('All')
    setQuery('')
    setOpenIds(new Set())
  }, [milestone?.id])

  useEffect(() => {
    if (!milestone || !topicParam) return
    if (!milestone.topics.some((topic) => topic.id === topicParam)) return
    setOpenIds(new Set([topicParam]))
    const timer = window.setTimeout(() => {
      document.getElementById(`topic-${topicParam}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 150)
    return () => window.clearTimeout(timer)
  }, [milestone, topicParam])

  const filteredTopics = useMemo(() => {
    if (!milestone) return []
    const term = query.trim().toLowerCase()
    return milestone.topics.filter((topic) => {
      if (levelFilter !== 'All' && topic.level !== levelFilter) return false
      if (!term) return true
      return `${topic.title} ${topic.summary} ${topic.level}`.toLowerCase().includes(term)
    })
  }, [milestone, levelFilter, query])

  if (!milestone) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="mt-2 text-2xl font-semibold text-ink">That milestone does not exist</h1>
        <p className="mt-2 max-w-md text-sm text-muted">
          The roadmap has 13 milestones, from Linux to production engineering. Head back to the road to pick one.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Back to the roadmap
        </Link>
      </div>
    )
  }

  const progress = milestoneProgress[milestone.id]
  const firstIncomplete = milestone.topics.find((topic) => !isTopicComplete(topic.id))
  const nextMilestone = milestone.nextId ? milestoneById.get(milestone.nextId) : undefined
  const allOpen = filteredTopics.length > 0 && filteredTopics.every((topic) => openIds.has(topic.id))

  const toggleOpen = (topicId: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(topicId)) next.delete(topicId)
      else next.add(topicId)
      return next
    })
  }

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds(new Set())
    } else {
      setOpenIds(new Set(filteredTopics.map((topic) => topic.id)))
    }
  }

  const openTopic = (topicId: string) => {
    setOpenIds((prev) => new Set(prev).add(topicId))
    window.setTimeout(() => {
      document.getElementById(`topic-${topicId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  return (
    <div>
      <div className="border-b border-line">
        <div className="container-page py-7 sm:py-9">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-muted transition-colors hover:text-ink focus-ring"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All milestones
          </Link>

          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                  <MilestoneIcon name={milestone.icon} className="h-5 w-5" />
                </span>
                <p className="eyebrow">Milestone {String(milestone.index + 1).padStart(2, '0')} of 13</p>
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{milestone.title}</h1>
              <p className="mt-2 text-sm font-medium text-muted">{milestone.tagline}</p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{milestone.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="chip">
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  {milestone.topics.length} topics
                </span>
                <span className="chip">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {formatDuration(milestone.totalMinutes)}
                </span>
                {LEVELS.map((level) => (
                  <span
                    key={level}
                    className="chip"
                    title={`${milestone.levelCounts[level]} ${level.toLowerCase()} topics`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {milestone.levelCounts[level]} {level}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex w-full items-center gap-5 rounded-xl border border-line bg-surface p-4 shadow-subtle sm:w-auto sm:min-w-[300px]">
              <ProgressRing percent={progress.percent} size={92} stroke={7} />
              <div className="min-w-0">
                <p className="text-xs text-muted">
                  {progress.done} of {progress.total} topics complete
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {progress.percent === 100 ? 'Milestone complete' : 'In progress'}
                </p>
                {firstIncomplete && (
                  <button
                    type="button"
                    onClick={() => openTopic(firstIncomplete.id)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline focus-ring rounded"
                  >
                    Continue at {firstIncomplete.title}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {!firstIncomplete && nextMilestone && (
                  <Link to={`/milestone/${nextMilestone.id}`} className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
                    Go to {nextMilestone.title}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page py-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_310px]">
          <div className="min-w-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-ink">Topics</h2>
                <p className="mt-1 text-xs text-muted">
                  Expand a topic to see why it matters, prerequisites, resources and practice work.
                </p>
              </div>
              <button type="button" onClick={toggleAll} className="btn-secondary self-start px-3 py-2 text-xs">
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${allOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                {allOpen ? 'Collapse all' : 'Expand all'}
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-1 overflow-x-auto">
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
              <label className="relative flex items-center">
                <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted" aria-hidden="true" />
                <span className="sr-only">Search topics in this milestone</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter topics…"
                  className="h-9 w-full rounded-lg border border-line bg-bg pl-8 pr-3 text-xs text-ink placeholder:text-muted/80 focus-ring sm:w-56"
                />
              </label>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
              {filteredTopics.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <p className="text-sm font-medium text-ink">No topics match this filter</p>
                  <p className="mt-1 text-xs text-muted">Try a different level or clear the search.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setLevelFilter('All')
                      setQuery('')
                    }}
                    className="btn-secondary mt-4 text-xs"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                filteredTopics.map((topic) => (
                  <TopicAccordion
                    key={topic.id}
                    topic={topic}
                    detail={topicDetail(milestone, topic)}
                    open={openIds.has(topic.id)}
                    onToggleOpen={() => toggleOpen(topic.id)}
                    completed={isTopicComplete(topic.id)}
                    onToggleComplete={() => toggleTopic(topic.id)}
                  />
                ))
              )}
            </div>

            <section className="mt-8">
              <h2 className="text-lg font-semibold text-ink">Apply what you learned</h2>
              <p className="mt-1 text-xs text-muted">
                Reading is not enough. Complete the exercises, use a free lab and build the mini-projects.
              </p>
              <div className="mt-4 grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Wrench className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    Practical exercises
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {milestone.exercises.map((exercise) => (
                      <li key={exercise} className="flex gap-2 text-[13px] leading-5 text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                        {exercise}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <FlaskConical className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    Hands-on labs
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {milestone.labs.map((lab) => (
                      <li key={lab.url}>
                        <a
                          href={lab.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-start gap-1.5 text-[13px] leading-5 text-muted transition-colors hover:text-ink"
                        >
                          {lab.label}
                          <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <FolderGit2 className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    Mini-projects
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {milestone.miniProjects.map((project) => (
                      <li key={project} className="flex gap-2 text-[13px] leading-5 text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {milestone.cloudComparison && (
              <section className="mt-8">
                <h2 className="text-lg font-semibold text-ink">Azure and GCP comparison</h2>
                <p className="mt-1 text-xs text-muted">
                  Optional reference. AWS is the primary track in this milestone; the table maps each capability to its
                  Azure and Google Cloud equivalent so you can transfer the concepts.
                </p>
                <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-surface">
                  <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-line bg-raised/60">
                        <th scope="col" className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                          Capability
                        </th>
                        <th scope="col" className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
                          AWS (primary)
                        </th>
                        <th scope="col" className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                          Azure (optional)
                        </th>
                        <th scope="col" className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                          GCP (optional)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {milestone.cloudComparison.map((row) => (
                        <tr key={row.capability} className="border-b border-line last:border-b-0">
                          <th scope="row" className="px-4 py-2.5 text-left font-medium text-ink">
                            {row.capability}
                          </th>
                          <td className="px-4 py-2.5 text-accent">{row.aws}</td>
                          <td className="px-4 py-2.5 text-muted">{row.azure}</td>
                          <td className="px-4 py-2.5 text-muted">{row.gcp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-xl border border-line bg-surface p-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Milestone progress</h2>
              <div className="mt-3 space-y-3">
                {LEVELS.map((level) => {
                  const levelData = progress.levels[level]
                  const percent = pct(levelData.done, levelData.total)
                  return (
                    <div key={level}>
                      <div className="flex items-center justify-between gap-2">
                        <LevelBadge level={level} />
                        <span className="font-mono text-[10px] tabular-nums text-muted">
                          {levelData.done}/{levelData.total}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface p-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Prerequisites</h2>
              {milestone.prerequisites.length === 0 ? (
                <p className="mt-2 text-[13px] leading-5 text-muted">
                  No prior milestone required. This is the starting point of the roadmap.
                </p>
              ) : (
                <ul className="mt-2.5 space-y-2">
                  {milestone.prerequisites.map((prerequisite) => {
                    const match = milestones.find((m) => m.title === prerequisite)
                    return (
                      <li key={prerequisite} className="text-[13px] leading-5">
                        {match ? (
                          <Link
                            to={`/milestone/${match.id}`}
                            className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                          >
                            <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                            {prerequisite}
                          </Link>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-muted">
                            <span className="h-1 w-1 rounded-full bg-muted" aria-hidden="true" />
                            {prerequisite}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-line bg-surface p-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Learning resources</h2>
              <ul className="mt-3 space-y-2.5">
                {milestone.resources.map((resource) => (
                  <li key={resource.url}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-start gap-2 text-[13px] leading-5 text-muted transition-colors hover:text-ink"
                    >
                      <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {resource.label}
                        <span className="mt-0.5 block text-[11px] text-muted/80">
                          {resource.kind === 'official' ? 'Official' : resource.kind === 'tool' ? 'Hands-on tool' : 'Community'}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-0.5 ml-auto h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">{nextMilestone ? 'Next milestone' : 'You reached the end'}</p>
            <p className="mt-1 text-sm font-medium text-ink">
              {nextMilestone ? nextMilestone.title : 'Put everything together in the capstone project.'}
            </p>
          </div>
          {nextMilestone ? (
            <Link to={`/milestone/${nextMilestone.id}`} className="btn-primary">
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <Link to="/projects?project=capstone" className="btn-primary">
              Open capstone
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
