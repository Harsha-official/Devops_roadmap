import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { Loader2, Lock, Mail, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

type AuthMode = 'signin' | 'signup' | 'forgot' | 'update'

const TITLES: Record<AuthMode, string> = {
  signin: 'Sign in to your account',
  signup: 'Create your account',
  forgot: 'Reset your password',
  update: 'Set a new password',
}

export function AuthDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const {
    passwordRecovery,
    clearPasswordRecovery,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
    updatePassword,
  } = useAuth()
  const [mode, setMode] = useState<AuthMode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    setError(null)
    setNotice(null)
    setBusy(false)
    setMode(passwordRecovery ? 'update' : 'signin')
  }, [open, passwordRecovery])

  useEffect(() => {
    if (!open) return
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const changeMode = (next: AuthMode) => {
    setMode(next)
    setError(null)
    setNotice(null)
    setPassword('')
    setConfirmPassword('')
  }

  const handleGoogle = async () => {
    setError(null)
    setNotice(null)
    setBusy(true)
    const message = await signInWithGoogle()
    if (message) {
      setError(message)
      setBusy(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setNotice(null)

    const normalizedEmail = email.trim()

    if (mode !== 'update' && !normalizedEmail) {
      setError('Enter your email address.')
      return
    }

    if (mode === 'signin') {
      if (!password) {
        setError('Enter your password.')
        return
      }
      setBusy(true)
      const message = await signInWithEmail(normalizedEmail, password)
      setBusy(false)
      if (message) {
        setError(message)
        return
      }
      onClose()
      return
    }

    if (mode === 'signup') {
      if (password.length < 6) {
        setError('Use a password with at least 6 characters.')
        return
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.')
        return
      }
      setBusy(true)
      const result = await signUpWithEmail(normalizedEmail, password)
      setBusy(false)
      if (result.error) {
        setError(result.error)
        return
      }
      if (result.needsConfirmation) {
        setNotice('Account created. Check your email to confirm it, then sign in.')
        setMode('signin')
        return
      }
      onClose()
      return
    }

    if (mode === 'forgot') {
      setBusy(true)
      const message = await resetPassword(normalizedEmail)
      setBusy(false)
      if (message) {
        setError(message)
        return
      }
      setNotice('Password reset link sent. Check your email.')
      setMode('signin')
      return
    }

    if (password.length < 6) {
      setError('Use a password with at least 6 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setBusy(true)
    const message = await updatePassword(password)
    setBusy(false)
    if (message) {
      setError(message)
      return
    }
    clearPasswordRecovery()
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="card max-h-[90vh] w-full max-w-md overflow-y-auto p-5 shadow-lift"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Account</p>
            <h2 id="auth-title" className="mt-1 text-lg font-semibold text-ink">
              {TITLES[mode]}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="btn-icon" aria-label="Close">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-5 text-muted">
          {mode === 'update'
            ? 'Choose a new password for your account.'
            : mode === 'forgot'
              ? 'Enter your account email and we will send a reset link.'
              : 'Sign in to sync your progress across devices.'}
        </p>

        {(mode === 'signin' || mode === 'signup') && (
          <>
            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className="btn-secondary mt-5 w-full"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <span className="text-sm font-bold" aria-hidden="true">
                  G
                </span>
              )}
              Continue with Google
            </button>
            <div className="my-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                or use email
              </span>
              <span className="h-px flex-1 bg-line" />
            </div>
          </>
        )}

        <form className="space-y-3" onSubmit={handleSubmit}>
          {mode !== 'update' && (
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-ink">Email</span>
              <span className="relative block">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  autoFocus
                  required
                  className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-3 text-sm text-ink placeholder:text-muted focus-ring"
                  placeholder="you@example.com"
                />
              </span>
            </label>
          )}

          {mode !== 'forgot' && (
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-ink">
                {mode === 'update' ? 'New password' : 'Password'}
              </span>
              <span className="relative block">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  autoFocus={mode === 'update'}
                  required
                  minLength={mode === 'signin' ? undefined : 6}
                  className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-3 text-sm text-ink placeholder:text-muted focus-ring"
                  placeholder={mode === 'signin' ? 'Your password' : 'At least 6 characters'}
                />
              </span>
            </label>
          )}

          {(mode === 'signup' || mode === 'update') && (
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-ink">Confirm password</span>
              <span className="relative block">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={6}
                  className="h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-3 text-sm text-ink placeholder:text-muted focus-ring"
                  placeholder="Repeat password"
                />
              </span>
            </label>
          )}

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-400" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="rounded-lg border border-line bg-raised px-3 py-2 text-xs text-muted" role="status">
              {notice}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn-primary w-full">
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {mode === 'signin'
              ? 'Sign in'
              : mode === 'signup'
                ? 'Create account'
                : mode === 'forgot'
                  ? 'Send reset link'
                  : 'Update password'}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          {mode === 'signin' && (
            <>
              <button type="button" onClick={() => changeMode('signup')} className="text-accent hover:underline">
                Create an account
              </button>
              <button type="button" onClick={() => changeMode('forgot')} className="text-muted hover:text-ink">
                Forgot password?
              </button>
            </>
          )}
          {mode === 'signup' && (
            <button type="button" onClick={() => changeMode('signin')} className="text-accent hover:underline">
              Already have an account? Sign in
            </button>
          )}
          {mode === 'forgot' && (
            <button type="button" onClick={() => changeMode('signin')} className="text-accent hover:underline">
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
