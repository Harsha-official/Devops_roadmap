import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  Blocks,
  Boxes,
  Check,
  Cloud,
  Code2,
  Container,
  Gauge,
  GitBranch,
  Network,
  Settings2,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Level } from '../data/types'
import { levelClasses } from '../lib/content'

const ICONS: Record<string, LucideIcon> = {
  Terminal,
  Network,
  Code2,
  GitBranch,
  Workflow,
  Container,
  Boxes,
  Cloud,
  Blocks,
  Settings2,
  Activity,
  ShieldCheck,
  Gauge,
}

export function MilestoneIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Boxes
  return <Icon className={className} aria-hidden="true" />
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5 focus-ring rounded-lg" aria-label="DevOps Roadmap home">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface">
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M7 20c0-3 4-3.6 4-7s-3-3.8-3-7"
            fill="none"
            stroke="rgb(var(--c-accent))"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M17 20c0-3-4-3.6-4-7s3-3.8 3-7"
            fill="none"
            stroke="rgb(var(--c-muted) / 0.75)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="8" cy="5" r="1.7" fill="rgb(var(--c-ink))" />
          <circle cx="16" cy="19" r="1.7" fill="rgb(var(--c-accent))" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold tracking-tight text-ink">DevOps Roadmap</span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Beginner → Production</span>
        </span>
      )}
    </Link>
  )
}

export function LevelBadge({ level, className = '' }: { level: Level; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${levelClasses(level)} ${className}`}
    >
      {level}
    </span>
  )
}

export function ProgressRing({
  percent,
  size = 128,
  stroke = 9,
  label,
  caption,
}: {
  percent: number
  size?: number
  stroke?: number
  label?: ReactNode
  caption?: ReactNode
}) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${percent}% complete`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          style={{ stroke: 'rgb(var(--c-line))' }}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          style={{
            stroke: 'rgb(var(--c-accent))',
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            transition: 'stroke-dashoffset 500ms ease',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-semibold tabular-nums text-ink">{label ?? `${percent}%`}</span>
        {caption && <span className="mt-0.5 text-[10px] uppercase tracking-wide text-muted">{caption}</span>}
      </div>
    </div>
  )
}

export function CompletedCheck({
  checked,
  onChange,
  label,
  size = 'md',
}: {
  checked: boolean
  onChange: () => void
  label: string
  size?: 'sm' | 'md'
}) {
  const dimension = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6'
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`${dimension} inline-flex shrink-0 items-center justify-center rounded-md border transition-colors focus-ring ${
        checked
          ? 'border-accent bg-accent text-[#04211d]'
          : 'border-line bg-bg text-transparent hover:border-muted/60'
      }`}
    >
      <Check className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={3} aria-hidden="true" />
    </button>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
}: {
  eyebrow?: string
  title: string
  description?: string
  aside?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-muted">{description}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  )
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}) {
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleKey)
    cancelRef.current?.focus()
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 animate-fade-in" onClick={onCancel} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="relative w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-lift animate-fade-up"
      >
        <h2 id="confirm-title" className="text-lg font-semibold text-ink">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button ref={cancelRef} type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="button"
            className="btn bg-red-500/90 px-4 py-2.5 text-white hover:bg-red-500"
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
