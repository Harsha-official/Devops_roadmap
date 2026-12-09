import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Bookmark, BookmarkCheck, Search } from 'lucide-react'
import { resources } from '../data/resources'
import type { ResourceKind } from '../data/types'
import { useProgress } from '../context/ProgressContext'
import { SectionHeading } from '../components/ui'

type KindFilter = 'All' | 'official' | 'community' | 'tool'

const KIND_LABEL: Record<ResourceKind, string> = {
  official: 'Official documentation',
  community: 'Community',
  tool: 'Hands-on tool',
}

const KIND_STYLES: Record<ResourceKind, string> = {
  official: 'border-accent/30 bg-accent/10 text-accent',
  community: 'border-line bg-raised text-muted',
  tool: 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400',
}

export function ResourcesPage() {
  const [searchParams] = useSearchParams()
  const qParam = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(qParam)
  const [kind, setKind] = useState<KindFilter>('All')
  const [category, setCategory] = useState('All')
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false)
  const { isBookmarked, toggleBookmark, data } = useProgress()

  useEffect(() => {
    setQuery(qParam)
  }, [qParam])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(resources.map((resource) => resource.category))).sort()],
    [],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return resources.filter((resource) => {
      if (kind !== 'All' && resource.kind !== kind) return false
      if (category !== 'All' && resource.category !== category) return false
      if (bookmarkedOnly && !isBookmarked(resource.id)) return false
      if (!term) return true
      return `${resource.label} ${resource.description} ${resource.category} ${resource.kind}`
        .toLowerCase()
        .includes(term)
    })
  }, [query, kind, category, bookmarkedOnly, isBookmarked])

  return (
    <div className="container-page py-10 sm:py-12">
      <SectionHeading
        eyebrow="Learning resources"
        title="Verified places to learn DevOps"
        description="Official documentation first, trusted community material second. Every link points to a maintained source, and you can bookmark resources to revisit later."
        aside={
          <button
            type="button"
            onClick={() => setBookmarkedOnly((prev) => !prev)}
            className={`btn-secondary px-3 py-2 text-xs ${bookmarkedOnly ? 'border-accent/40 text-accent' : ''}`}
            aria-pressed={bookmarkedOnly}
          >
            <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Bookmarked ({data.bookmarks.length})
          </button>
        }
      />

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-1 overflow-x-auto">
          {(['All', 'official', 'community', 'tool'] as KindFilter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setKind(item)}
              className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium capitalize transition-colors focus-ring ${
                kind === item ? 'bg-accent/15 text-accent' : 'text-muted hover:bg-raised hover:text-ink'
              }`}
            >
              {item === 'All' ? 'All resources' : item}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="relative flex items-center">
            <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span className="sr-only">Search resources</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search resources…"
              className="h-9 w-full rounded-lg border border-line bg-bg pl-8 pr-3 text-xs text-ink placeholder:text-muted/80 focus-ring sm:w-60"
            />
          </label>
          <label className="flex items-center gap-2 text-[11px] text-muted">
            <span className="sr-only sm:not-sr-only">Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-9 w-full rounded-lg border border-line bg-bg px-2.5 text-xs text-ink focus-ring sm:w-44"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All categories' : item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">
        Showing {filtered.length} of {resources.length} resources · Official documentation is separated from community
        courses and tools.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-line bg-surface px-5 py-14 text-center">
          <p className="text-sm font-medium text-ink">No resources match those filters.</p>
          <p className="mt-1 text-xs text-muted">Try clearing the search or the bookmark filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setKind('All')
              setCategory('All')
              setBookmarkedOnly(false)
            }}
            className="btn-secondary mt-4 text-xs"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {filtered.map((resource) => {
            const bookmarked = isBookmarked(resource.id)
            return (
              <li key={resource.id} className="group relative rounded-xl border border-line bg-surface transition-colors hover:border-muted/40">
                <button
                  type="button"
                  onClick={() => toggleBookmark(resource.id)}
                  className={`absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors focus-ring ${
                    bookmarked
                      ? 'border-accent/40 bg-accent/10 text-accent'
                      : 'border-transparent text-muted hover:border-line hover:bg-raised hover:text-ink'
                  }`}
                  aria-label={`${bookmarked ? 'Remove bookmark for' : 'Bookmark'} ${resource.label}`}
                  aria-pressed={bookmarked}
                >
                  {bookmarked ? (
                    <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full flex-col rounded-xl p-4 pr-12 focus-ring"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${KIND_STYLES[resource.kind]}`}>
                      {resource.kind === 'official' ? 'Official' : resource.kind === 'tool' ? 'Tool' : 'Community'}
                    </span>
                    <span className="text-[11px] text-muted">{resource.category}</span>
                  </div>
                  <h2 className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-ink">
                    {resource.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </h2>
                  <p className="mt-1.5 flex-1 text-[13px] leading-6 text-muted">{resource.description}</p>
                  <p className="mt-3 text-[11px] text-muted/80">
                    {KIND_LABEL[resource.kind]}
                    {resource.milestoneId ? ' · linked to a milestone' : ''}
                  </p>
                </a>
              </li>
            )
          })}
        </ul>
      )}

      <div className="mt-8 rounded-xl border border-line bg-surface p-4 text-xs leading-6 text-muted">
        <p className="font-medium text-ink">How resources are labelled</p>
        <p className="mt-1">
          <span className="text-accent">Official</span> means documentation maintained by the project or vendor.{' '}
          <span className="text-ink">Community</span> means free courses, books or guides from trusted educators.{' '}
          <span className="text-ink">Tools</span> are interactive labs or registries. All links open the real source.
        </p>
      </div>
    </div>
  )
}
