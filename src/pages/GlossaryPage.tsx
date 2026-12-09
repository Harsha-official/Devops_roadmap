import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { glossary } from '../data/glossary'
import { SectionHeading } from '../components/ui'

export function GlossaryPage() {
  const [searchParams] = useSearchParams()
  const qParam = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(qParam)
  const [category, setCategory] = useState('All')

  useEffect(() => {
    setQuery(qParam)
  }, [qParam])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(glossary.map((term) => term.category))).sort()],
    [],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return [...glossary]
      .sort((a, b) => a.term.localeCompare(b.term))
      .filter((item) => {
        if (category !== 'All' && item.category !== category) return false
        if (!term) return true
        return `${item.term} ${item.definition} ${item.category}`.toLowerCase().includes(term)
      })
  }, [query, category])

  return (
    <div className="container-page py-10 sm:py-12">
      <SectionHeading
        eyebrow="Reference"
        title="DevOps glossary"
        description="The terms that show up in interviews, incident calls and design reviews. Keep this open while you work through the roadmap."
        aside={
          <div className="text-right">
            <p className="font-mono text-lg tabular-nums text-ink">{filtered.length}</p>
            <p className="text-[11px] text-muted">of {glossary.length} terms</p>
          </div>
        }
      />

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex w-full items-center sm:max-w-md">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted" aria-hidden="true" />
          <span className="sr-only">Search glossary</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a term or definition…"
            className="h-9 w-full rounded-lg border border-line bg-bg pl-8 pr-3 text-xs text-ink placeholder:text-muted/80 focus-ring"
          />
        </label>
        <label className="flex items-center gap-2 text-[11px] text-muted">
          <span className="sr-only sm:not-sr-only">Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-9 w-full rounded-lg border border-line bg-bg px-2.5 text-xs text-ink focus-ring sm:w-52"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === 'All' ? 'All categories' : item}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-line bg-surface px-5 py-14 text-center">
          <p className="text-sm font-medium text-ink">No terms match “{query}”.</p>
          <p className="mt-1 text-xs text-muted">Try a shorter term or clear the category filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setCategory('All')
            }}
            className="btn-secondary mt-4 text-xs"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.term} className="border-b border-line py-4">
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-ink">{item.term}</span>
                <span className="rounded-full border border-line bg-raised px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted">
                  {item.category}
                </span>
              </dt>
              <dd className="mt-1.5 text-[13px] leading-6 text-muted">{item.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
