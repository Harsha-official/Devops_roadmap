import { ChevronDown, ChevronRight, ExternalLink, FolderGit2, Layers } from 'lucide-react'
import type { Project } from '../data/types'
import { CompletedCheck, LevelBadge } from './ui'

export function ProjectCard({
  project,
  open,
  onToggleOpen,
  completed,
  onToggleComplete,
  featured = false,
}: {
  project: Project
  open: boolean
  onToggleOpen: () => void
  completed: boolean
  onToggleComplete: () => void
  featured?: boolean
}) {
  const panelId = `project-panel-${project.id}`
  const shownTech = project.technologies.slice(0, 4)
  const extraTech = project.technologies.length - shownTech.length

  return (
    <article
      id={`project-${project.id}`}
      className={`relative scroll-mt-24 overflow-hidden rounded-xl border bg-surface ${
        featured ? 'border-accent/30' : 'border-line'
      }`}
    >
      {featured && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(60% 130% at 100% 0%, rgb(var(--c-accent) / 0.10), transparent 60%)',
          }}
          aria-hidden="true"
        />
      )}

      <div className="relative flex items-start gap-3 p-4 sm:p-5">
        <div className="pt-1">
          <CompletedCheck
            checked={completed}
            onChange={onToggleComplete}
            label={`Mark ${project.title} as ${completed ? 'not complete' : 'complete'}`}
          />
        </div>
        <button
          type="button"
          onClick={onToggleOpen}
          className="flex min-w-0 flex-1 items-start gap-3 rounded-md text-left focus-ring"
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              {featured ? (
                <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
                  Final capstone
                </span>
              ) : (
                <LevelBadge level={project.level} />
              )}
              {completed && <span className="text-[10px] font-medium uppercase tracking-wide text-accent">Completed</span>}
            </span>
            <span className={`mt-1.5 block text-sm font-semibold leading-6 ${completed ? 'text-muted' : 'text-ink'}`}>
              {project.title}
            </span>
            <span className="mt-1 line-clamp-2 block max-w-2xl text-[13px] leading-5 text-muted">{project.problem}</span>
            <span className="mt-2 flex flex-wrap items-center gap-1.5">
              {shownTech.map((tech) => (
                <span key={tech} className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-muted">
                  {tech}
                </span>
              ))}
              {extraTech > 0 && <span className="text-[10px] text-muted">+{extraTech} more</span>}
            </span>
          </span>
          <ChevronDown
            className={`mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {open && (
        <div id={panelId} className="relative border-t border-line px-4 pb-5 pt-4 sm:px-5">
          <div className="space-y-5">
            <div>
              <h4 className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Layers className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                Architecture flow
              </h4>
              <div className="mt-2 flex items-center gap-1.5 overflow-x-auto rounded-lg border border-line bg-bg/50 p-3">
                {project.flow.map((stage, index) => (
                  <div key={`${stage}-${index}`} className="flex shrink-0 items-center gap-1.5">
                    <span className="rounded-md border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px] text-ink">
                      {stage}
                    </span>
                    {index < project.flow.length - 1 && (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold text-ink">Problem statement</h4>
                <p className="mt-1.5 text-[13px] leading-6 text-muted">{project.problem}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-ink">Prerequisites</h4>
                <ul className="mt-1.5 space-y-1.5">
                  {project.prerequisites.map((item) => (
                    <li key={item} className="flex gap-2 text-[13px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-ink">Step-by-step implementation</h4>
              <ol className="mt-2 space-y-2">
                {project.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-[13px] leading-5 text-muted">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-line bg-bg font-mono text-[10px] text-muted">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg border border-line bg-bg/40 p-3.5">
              <h4 className="text-xs font-semibold text-ink">Expected output</h4>
              <p className="mt-1.5 text-[13px] leading-6 text-muted">{project.expectedOutput}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold text-ink">Testing instructions</h4>
                <ul className="mt-1.5 space-y-1.5">
                  {project.testing.map((item) => (
                    <li key={item} className="flex gap-2 text-[13px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/70" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-ink">Deployment instructions</h4>
                <ul className="mt-1.5 space-y-1.5">
                  {project.deployment.map((item) => (
                    <li key={item} className="flex gap-2 text-[13px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/70" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold text-ink">Technologies</h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-ink">Skills gained</h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={project.githubSearch}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                Find reference implementations on GitHub
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <button type="button" onClick={onToggleComplete} className={completed ? 'btn-secondary text-xs' : 'btn-primary text-xs'}>
                {completed ? 'Mark as not complete' : 'Mark project complete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
