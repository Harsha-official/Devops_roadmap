import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })))
const MilestonePage = lazy(() =>
  import('./pages/MilestonePage').then((module) => ({ default: module.MilestonePage })),
)
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((module) => ({ default: module.ResourcesPage })),
)
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((module) => ({ default: module.ProjectsPage })),
)
const GlossaryPage = lazy(() =>
  import('./pages/GlossaryPage').then((module) => ({ default: module.GlossaryPage })),
)
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((module) => ({ default: module.DashboardPage })),
)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink">This road does not go there</h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        The page you are looking for is not part of the roadmap. Head back to the main journey.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to the roadmap
      </Link>
    </div>
  )
}

function LoadingPage() {
  return (
    <div className="container-page flex min-h-[40vh] items-center justify-center py-20">
      <p className="text-sm text-muted">Loading roadmap...</p>
    </div>
  )
}

export default function App() {
  const skipToContent = () => {
    const main = document.getElementById('main')
    main?.focus()
    main?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault()
          skipToContent()
        }}
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <ScrollToTop />
        <Suspense fallback={<LoadingPage />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/milestone/:id" element={<MilestonePage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
