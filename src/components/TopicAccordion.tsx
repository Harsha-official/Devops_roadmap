import { BookOpen, ChevronDown, Clock, ExternalLink, FlaskConical, FolderGit2, Layers, ListChecks, Play, Wrench } from 'lucide-react'
import type { Topic } from '../data/types'
import type { TopicDetail } from '../lib/content'
import { formatDuration } from '../lib/format'
import { CompletedCheck, LevelBadge } from './ui'

export function TopicAccordion({
  topic,
  detail,
  open,
  onToggleOpen,
  completed,
  onToggleComplete,
}: {
  topic: Topic
  detail: TopicDetail
  open: boolean
  onToggleOpen: () => void
  completed: boolean
  onToggleComplete: () => void
}) {
  const panelId = `topic-panel-${topic.id}`

  return (
    <div id={`topic-${topic.id}`} className={`scroll-mt-24 border-b border-line last:border-b-0 ${open ? 'bg-raised/30' : ''}`}>
      <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
        <div className="pt-1">
          <CompletedCheck
            checked={completed}
            onChange={onToggleComplete}
            label={`Mark ${topic.title} as ${completed ? 'not complete' : 'complete'}`}
            size="sm"
          />
        </div>
        <button
          type="button"
          onClick={onToggleOpen}
          className="flex min-w-0 flex-1 items-start gap-3 rounded-md text-left focus-ring"
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="pt-0.5 font-mono text-[10px] tabular-nums text-muted">
            {String(detail.position).padStart(2, '0')}
          </span>
          <span className="min-w-0 flex-1">
            <span
              className={`block text-sm font-medium leading-6 ${
                completed ? 'text-muted line-through decoration-line' : 'text-ink'
              }`}
            >
              {topic.title}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <LevelBadge level={topic.level} />
              <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {formatDuration(topic.minutes)}
              </span>
              {completed && <span className="text-[11px] font-medium text-accent">Completed</span>}
            </span>
          </span>
          <ChevronDown
            className={`mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {open && (
        <div id={panelId} className="border-t border-line/70 px-4 pb-5 pt-4 sm:px-5 sm:pl-[52px]">
          <div className="space-y-5">
            <p className="text-sm leading-6 text-ink/90">{topic.summary}</p>

            <div className="rounded-lg border border-line bg-bg/50 p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Why it matters</p>
              <p className="mt-1.5 text-sm leading-6 text-muted">{detail.why}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <ListChecks className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  Prerequisites
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {detail.prerequisites.map((item) => (
                    <li key={item} className="flex gap-2 text-[13px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/70" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <Layers className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  Subtopics
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {detail.subtopics.map((item) => (
                    <li key={item} className="flex gap-2 text-[13px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/70" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-ink">Learn</h4>
              <p className="mt-1 text-[11px] text-muted">
                Start with official documentation, then use optional video walkthroughs and trusted free resources to
                reinforce the concepts.
              </p>
              <div className="mt-2 overflow-hidden rounded-lg border border-line">
                <div className="border-b border-line bg-raised/50 px-3.5 py-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Official documentation
                  </p>
                </div>
                <div className="divide-y divide-line">
                  {detail.officialResources.map((resource) => (
                    <a
                      key={resource.url}
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-raised"
                    >
                      <BookOpen className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-medium text-ink">{resource.label}</span>
                        <span className="block text-[11px] text-muted">
                          Official resource{resource.note ? ` · ${resource.note}` : ''}
                        </span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                {detail.videoResources.length > 0 && (
                  <>
                    <div className="border-y border-line bg-raised/50 px-3.5 py-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Video explanations <span className="normal-case tracking-normal text-muted/80">· optional · Abhishek Veeramalla</span>
                      </p>
                    </div>
                    <div className="divide-y divide-line">
                      {detail.videoResources.map((video) => (
                        <a
                          key={video.url}
                          href={video.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-raised"
                        >
                          <Play className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                          <span className="min-w-0 flex-1">
                            <span className="block text-[13px] font-medium text-ink">{video.label}</span>
                            <span className="block text-[11px] text-muted">
                              {video.note ?? 'Abhishek Veeramalla · supplementary video'}
                            </span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </>
                )}

                {detail.otherResources.length > 0 && (
                  <>
                    <div className="border-y border-line bg-raised/50 px-3.5 py-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Other trusted free resources
                      </p>
                    </div>
                    <div className="divide-y divide-line">
                      {detail.otherResources.map((resource) => (
                        <a
                          key={resource.url}
                          href={resource.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-raised"
                        >
                          <BookOpen className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] font-medium text-ink">{resource.label}</span>
                            <span className="block text-[11px] text-muted">
                              Trusted free resource{resource.note ? ` · ${resource.note}` : ''}
                            </span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-ink">Practise</h4>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                <div className="rounded-lg border border-line bg-bg/40 p-3">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                    <Wrench className="h-3 w-3" aria-hidden="true" /> Exercise
                  </p>
                  <p className="mt-1.5 text-[12px] leading-5 text-ink/90">{detail.exercise}</p>
                </div>
                <a
                  href={detail.lab.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-lg border border-line bg-bg/40 p-3 transition-colors hover:border-muted/50"
                >
                  <p className="flex items-center justify-between gap-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
                    <span className="flex items-center gap-1.5">
                      <FlaskConical className="h-3 w-3" aria-hidden="true" /> Lab
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </p>
                  <p className="mt-1.5 text-[12px] leading-5 text-ink/90 group-hover:text-ink">{detail.lab.label}</p>
                </a>
                <div className="rounded-lg border border-line bg-bg/40 p-3">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                    <FolderGit2 className="h-3 w-3" aria-hidden="true" /> Mini-project
                  </p>
                  <p className="mt-1.5 text-[12px] leading-5 text-ink/90">{detail.miniProject}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Estimated learning time: {formatDuration(topic.minutes)}
              </span>
              <button
                type="button"
                onClick={onToggleComplete}
                className={completed ? 'btn-secondary' : 'btn-primary'}
              >
                {completed ? 'Mark as not complete' : 'Mark complete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
