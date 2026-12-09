import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookMarked, BookOpen, FolderGit2, Route, Search, Terminal, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { milestones } from '../data/milestones'
import { projects } from '../data/projects'
import { resources } from '../data/resources'
import { glossary } from '../data/glossary'

type ResultKind = 'Milestone' | 'Topic' | 'Project' | 'Resource' | 'Glossary'

interface SearchEntry {
  id: string
  label: string
  meta: string
  kind: ResultKind
  to: string
  haystack: string
}

const KIND_ICON: Record<ResultKind, LucideIcon> = {
  Milestone: Route,
  Topic: BookOpen,
  Project: FolderGit2,
  Resource: BookMarked,
  Glossary: Terminal,
}

const FILTERS = ['All', 'Topic', 'Project', 'Resource', 'Glossary'] as const
type Filter = (typeof FILTERS)[number]

const index: SearchEntry[] = [
  ...milestones.map((m) => ({
    id: `m-${m.id}`,
    label: m.title,
    meta: `Milestone ${m.index + 1} · ${m.topics.length} topics`,
    kind: 'Milestone' as const,
    to: `/milestone/${m.id}`,
    haystack: `${m.title} ${m.tagline} ${m.description}`.toLowerCase(),
  })),
  ...milestones.flatMap((m) =>
    m.topics.map((t) => ({
      id: `t-${t.id}`,
      label: t.title,
      meta: `${m.title} · ${t.level}`,
      kind: 'Topic' as const,
      to: `/milestone/${m.id}?topic=${t.id}`,
      haystack: `${t.title} ${t.summary} ${m.title} ${t.level}`.toLowerCase(),
    })),
  ),
  ...projects.map((p) => ({
    id: `p-${p.id}`,
    label: p.title,
    meta: `${p.level} project`,
    kind: 'Project' as const,
    to: `/projects?project=${p.id}`,
    haystack: `${p.title} ${p.problem} ${p.technologies.join(' ')}`.toLowerCase(),
  })),
  ...resources.map((r) => ({
    id: `r-${r.id}`,
    label: r.label,
    meta: `${r.category} · ${r.kind}`,
    kind: 'Resource' as const,
    to: `/resources?q=${encodeURIComponent(r.label)}`,
    haystack: `${r.label} ${r.description} ${r.category} ${r.kind}`.toLowerCase(),
  })),
  ...glossary.map((g) => ({
    id: `g-${g.term}`,
    label: g.term,
    meta: `Glossary · ${g.category}`,
    kind: 'Glossary' as const,
    to: `/glossary?q=${encodeURIComponent(g.term)}`,
    haystack: `${g.term} ${g.definition} ${g.category}`.toLowerCase(),
  })),
]

const suggestions = ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Prometheus', 'SLO']

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('All')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return index
      .filter((entry) => (filter === 'All' ? true : entry.kind === filter))
      .filter((entry) => entry.haystack.includes(term))
      .slice(0, 30)
  }, [query, filter])

  useEffect(() => {
    if (!open) return
    setActive(0)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query, filter])

  if (!open) return null

  const go = (entry: SearchEntry) => {
    navigate(entry.to)
    setQuery('')
    onClose()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((prev) => Math.min(prev + 1, results.length - 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((prev) => Math.max(prev - 1, 0))
    }
    if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      go(results[active])
    }
  }

  return (
    <div className="fixed inset-0 z-[75] flex items-start justify-center p-4 pt-[10vh] sm:pt-[14vh]">
      <div className="absolute inset-0 bg-black/60 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the roadmap"
        className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-lift animate-fade-up"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics, projects, resources, glossary…"
            className="h-14 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/80"
            aria-label="Search query"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" onClick={onClose} className="btn-icon" aria-label="Close search">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto border-b border-line px-3 py-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-ring ${
                filter === item ? 'bg-raised text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
          <span className="ml-auto hidden shrink-0 items-center gap-1 pl-2 text-[10px] text-muted sm:flex">
            <kbd className="rounded border border-line px-1.5 py-0.5 font-mono">↑</kbd>
            <kbd className="rounded border border-line px-1.5 py-0.5 font-mono">↓</kbd>
            <kbd className="rounded border border-line px-1.5 py-0.5 font-mono">↵</kbd>
          </span>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {query.trim() === '' ? (
            <div className="px-2 py-3">
              <p className="eyebrow mb-3">Try searching for</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="chip hover:border-muted/50 hover:text-ink"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm text-ink">No results for “{query}”</p>
              <p className="mt-1 text-xs text-muted">Try a technology, a milestone or a glossary term.</p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results">
              {results.map((entry, i) => {
                const Icon = KIND_ICON[entry.kind]
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(entry)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        i === active ? 'bg-raised' : 'hover:bg-raised'
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-bg">
                        <Icon className="h-4 w-4 text-muted" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-ink">{entry.label}</span>
                        <span className="block truncate text-xs text-muted">{entry.meta}</span>
                      </span>
                      <span className="hidden shrink-0 text-[10px] font-medium uppercase tracking-wide text-muted sm:block">
                        {entry.kind}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <div className="border-t border-line px-4 py-2 text-[11px] text-muted">
          {results.length > 0 ? `${results.length} results` : 'Search across all 13 milestones'}
        </div>
      </div>
    </div>
  )
}
