import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { capstone, projectsByLevel } from '../data/projects'
import type { Level, Project } from '../data/types'
import { useProgress } from '../context/ProgressContext'
import { SectionHeading } from '../components/ui'
import { ProjectCard } from '../components/ProjectCard'

type LevelFilter = 'All' | Level

const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced']

export function ProjectsPage() {
  const [searchParams] = useSearchParams()
  const projectParam = searchParams.get('project')
  const [openId, setOpenId] = useState<string | null>(projectParam)
  const [level, setLevel] = useState<LevelFilter>('All')
  const [query, setQuery] = useState('')
  const { isProjectComplete, toggleProject, completedProjectCount } = useProgress()

  useEffect(() => {
    if (!projectParam) return
    setLevel('All')
    setQuery('')
    setOpenId(projectParam)
    const timer = window.setTimeout(() => {
      document.getElementById(`project-${projectParam}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 150)
    return () => window.clearTimeout(timer)
  }, [projectParam])

  const sections = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matches = (project: Project) => {
      if (!term) return true
      return `${project.title} ${project.problem} ${project.technologies.join(' ')} ${project.level}`
        .toLowerCase()
        .includes(term)
    }
    return LEVELS.filter((item) => level === 'All' || item === level).map((item) => ({
      level: item,
      projects: projectsByLevel[item].filter(matches),
    }))
  }, [level, query])

  const totalShown = sections.reduce((sum, section) => sum + section.projects.length, 0)

  const renderProject = (project: Project) => (
    <ProjectCard
      key={project.id}
      project={project}
      open={openId === project.id}
      onToggleOpen={() => setOpenId((prev) => (prev === project.id ? null : project.id))}
      completed={isProjectComplete(project.id)}
      onToggleComplete={() => toggleProject(project.id)}
    />
  )

  return (
    <div className="container-page py-10 sm:py-12">
      <SectionHeading
        eyebrow="Hands-on portfolio"
        title="Build projects that prove the roadmap"
        description="From a first Linux server to a production-style platform. Each project includes a problem statement, architecture flow, implementation steps, testing and deployment guidance."
        aside={
          <div className="text-right">
            <p className="font-mono text-lg tabular-nums text-ink">{completedProjectCount}/20</p>
            <p className="text-[11px] text-muted">projects completed</p>
          </div>
        }
      />

      <div className="mt-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
            Final capstone
          </span>
          <span className="text-[11px] text-muted">Combine every milestone into one production-grade platform</span>
        </div>
        <ProjectCard
          project={capstone}
          open={openId === capstone.id}
          onToggleOpen={() => setOpenId((prev) => (prev === capstone.id ? null : capstone.id))}
          completed={isProjectComplete(capstone.id)}
          onToggleComplete={() => toggleProject(capstone.id)}
          featured
        />
      </div>

      <div className="mt-8 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 overflow-x-auto">
          {(['All', ...LEVELS] as LevelFilter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-ring ${
                level === item ? 'bg-accent/15 text-accent' : 'text-muted hover:bg-raised hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="relative flex items-center">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted" aria-hidden="true" />
          <span className="sr-only">Search projects</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or technologies…"
            className="h-9 w-full rounded-lg border border-line bg-bg pl-8 pr-3 text-xs text-ink placeholder:text-muted/80 focus-ring sm:w-72"
          />
        </label>
      </div>

      <p className="mt-4 text-xs text-muted">
        Showing {totalShown} portfolio {totalShown === 1 ? 'project' : 'projects'} across beginner, intermediate and
        advanced levels, plus the capstone above.
      </p>

      {totalShown === 0 ? (
        <div className="mt-5 rounded-xl border border-line bg-surface px-5 py-14 text-center">
          <p className="text-sm font-medium text-ink">No projects match this search.</p>
          <p className="mt-1 text-xs text-muted">Try a technology such as Terraform, Argo CD or Kubernetes.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setLevel('All')
            }}
            className="btn-secondary mt-4 text-xs"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-2 space-y-9">
          {sections.map((section) => (
            <section key={section.level}>
              <div className="flex flex-col gap-1 border-b border-line pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-lg font-semibold text-ink">{section.level} projects</h2>
                  <span className="font-mono text-[11px] text-muted">{section.projects.length}</span>
                </div>
                <p className="text-xs text-muted">
                  {section.level === 'Beginner'
                    ? 'Build confidence with focused, real tasks.'
                    : section.level === 'Intermediate'
                      ? 'Connect tools into working delivery and operations workflows.'
                      : 'Design, secure and operate production-grade systems.'}
                </p>
              </div>
              {section.projects.length === 0 ? (
                <p className="py-6 text-sm text-muted">No {section.level.toLowerCase()} projects match this search.</p>
              ) : (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {section.projects.map(renderProject)}
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      <div className="mt-10 rounded-xl border border-line bg-surface p-4 text-xs leading-6 text-muted">
        <p className="font-medium text-ink">About the repository links</p>
        <p className="mt-1">
          Each project links to a GitHub search for reference implementations rather than an unverifiable single
          repository. Build the project yourself, then publish it on GitHub and link it from your portfolio.
        </p>
      </div>
    </div>
  )
}
