import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Logo } from './ui'

const learnLinks = [
  { label: 'Learning roadmap', to: '/' },
  { label: 'Learning resources', to: '/resources' },
  { label: 'Hands-on projects', to: '/projects' },
  { label: 'DevOps glossary', to: '/glossary' },
]

const trackLinks = [
  { label: 'Progress dashboard', to: '/dashboard' },
  { label: 'First milestone', to: '/milestone/linux' },
  { label: 'Final milestone', to: '/milestone/sre' },
  { label: 'Capstone project', to: '/projects?project=capstone' },
]

const officialLinks = [
  { label: 'Kubernetes Docs', url: 'https://kubernetes.io/docs/' },
  { label: 'AWS Documentation', url: 'https://docs.aws.amazon.com/' },
  { label: 'Terraform Docs', url: 'https://developer.hashicorp.com/terraform/docs' },
  { label: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions' },
]

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface/60">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              A structured journey from Linux fundamentals to production engineering. Learn, practise and prove it with
              real projects.
            </p>
            <p className="mt-4 font-mono text-[11px] leading-5 text-muted/80">
              13 milestones · hands-on labs · portfolio projects
              <br />
              Progress saved locally in your browser.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-3">Learn</p>
            <ul className="space-y-2.5">
              {learnLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-muted transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-3">Track</p>
            <ul className="space-y-2.5">
              {trackLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-muted transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-3">Official docs</p>
            <ul className="space-y-2.5">
              {officialLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Built for learners who want to operate real production systems, not just read about them.</p>
          <p>
            Documentation links point to official sources. Community and tool resources are labelled separately.
          </p>
        </div>
      </div>
    </footer>
  )
}
