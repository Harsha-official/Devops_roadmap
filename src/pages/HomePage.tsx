import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, FlaskConical, FolderGit2, Target } from 'lucide-react'
import { Hero } from '../components/Hero'
import { Roadmap } from '../components/Roadmap'
import { SectionHeading } from '../components/ui'
import { useProgress } from '../context/ProgressContext'

const principles = [
  {
    title: 'Learn the why, not just the command',
    description:
      'Every topic explains what it is, why it matters in production, what to learn first and where the official documentation lives.',
  },
  {
    title: 'Practise in real labs',
    description:
      'Each milestone includes exercises and free labs so you type the commands, break things safely and fix them yourself.',
  },
  {
    title: 'Prove it with projects',
    description:
      'Build a portfolio from small scripts to a production-style platform combining CI/CD, Kubernetes, AWS, GitOps and observability.',
  },
]

export function HomePage() {
  const { completedProjectCount } = useProgress()

  return (
    <>
      <Hero />
      <Roadmap />

      <section className="border-b border-line py-14 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionHeading
            eyebrow="How it works"
            title="A roadmap, not a reading list"
            description="The path is ordered on purpose. Each milestone assumes the previous one and ends with something you can demonstrate, not just something you read."
          />
          <div className="border-t border-line">
            {principles.map((principle, index) => (
              <div key={principle.title} className="flex gap-5 border-b border-line py-5">
                <span className="mt-0.5 font-mono text-[11px] text-muted">0{index + 1}</span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{principle.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{principle.description}</p>
                </div>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-5">
              <Link to="/resources" className="btn-secondary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Verified resources
              </Link>
              <Link to="/projects" className="btn-ghost">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                Browse projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-xl border border-line bg-surface p-6 sm:p-8">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(50% 120% at 100% 0%, rgb(var(--c-accent) / 0.10), transparent 65%)',
              }}
              aria-hidden="true"
            />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
              <div>
                <p className="eyebrow mb-2">From source code to production</p>
                <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
                  Finish with a platform you can show, explain and operate.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                  The capstone combines GitHub, CI/CD, Docker, Kubernetes, AWS, Terraform, Ansible, Argo CD, Prometheus,
                  Grafana and Trivy into one secure, monitored deployment lifecycle.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link to="/projects?project=capstone" className="btn-primary">
                    Explore the capstone
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/dashboard" className="btn-secondary">
                    <Target className="h-4 w-4" aria-hidden="true" />
                    Track progress
                  </Link>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
                <div className="bg-surface p-4">
                  <dt className="text-[11px] text-muted">Projects</dt>
                  <dd className="mt-1 text-xl font-semibold text-ink">20</dd>
                </div>
                <div className="bg-surface p-4">
                  <dt className="text-[11px] text-muted">Projects done</dt>
                  <dd className="mt-1 text-xl font-semibold text-ink">{completedProjectCount}</dd>
                </div>
                <div className="bg-surface p-4">
                  <dt className="flex items-center gap-1.5 text-[11px] text-muted">
                    <FlaskConical className="h-3 w-3" aria-hidden="true" /> Labs
                  </dt>
                  <dd className="mt-1 text-xl font-semibold text-ink">Free</dd>
                </div>
                <div className="bg-surface p-4">
                  <dt className="text-[11px] text-muted">Format</dt>
                  <dd className="mt-1 text-xl font-semibold text-ink">Hands-on</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
