import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Moon, Route, Search, Sun, X } from 'lucide-react'
import { AuthButton } from './AuthButton'
import { Logo } from './ui'
import { SearchDialog } from './SearchDialog'
import { useTheme } from '../context/ThemeContext'
import { useProgress } from '../context/ProgressContext'
import { totals } from '../data/milestones'

const links = [
  { label: 'Overview', to: '/' },
  { label: 'Resources', to: '/resources' },
  { label: 'Projects', to: '/projects' },
  { label: 'Glossary', to: '/glossary' },
]

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { overallPercent, completedTopicCount } = useProgress()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const goRoadmap = () => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      window.setTimeout(() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' }), 120)
    } else {
      document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center gap-3">
          <Logo />

          <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-[13px] font-medium transition-colors focus-ring ${
                    isActive ? 'bg-raised text-ink' : 'text-muted hover:text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={goRoadmap}
              className="rounded-md px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink focus-ring"
            >
              Roadmap
            </button>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-muted transition-colors hover:border-muted/50 hover:text-ink focus-ring"
              aria-label="Search (Ctrl or Command plus K)"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden text-xs lg:inline">Search</span>
              <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] lg:inline">⌘K</kbd>
            </button>

            <Link
              to="/dashboard"
              className="hidden items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 transition-colors hover:border-muted/50 focus-ring sm:flex"
              aria-label={`Progress dashboard, ${overallPercent} percent complete`}
            >
              <span className="h-1.5 w-16 overflow-hidden rounded-full bg-line">
                <span
                  className="block h-full rounded-full bg-accent transition-[width] duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </span>
              <span className="font-mono text-[11px] tabular-nums text-muted">
                {completedTopicCount}/{totals.topics}
              </span>
            </Link>

            <div className="hidden sm:block">
              <AuthButton watchRecovery />
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="btn-icon"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="btn-icon md:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-line bg-surface px-5 py-3 md:hidden">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-raised text-ink' : 'text-muted hover:text-ink'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={goRoadmap}
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted hover:text-ink"
              >
                <Route className="h-4 w-4" aria-hidden="true" /> Roadmap
              </button>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-raised text-ink' : 'text-muted hover:text-ink'
                  }`
                }
              >
                Progress dashboard
              </NavLink>
              <div className="mt-2 border-t border-line pt-2">
                <AuthButton full />
              </div>
            </nav>
          </div>
        )}
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
