import { useState } from 'react'
import { Loader2, LogIn, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function AuthButton({ full = false }: { full?: boolean }) {
  const { user, configured, signInWithGoogle, signOut } = useAuth()
  const { syncState, syncError } = useProgress()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSignIn = async () => {
    setError(null)
    setBusy(true)
    const message = await signInWithGoogle()
    setBusy(false)
    if (message) setError(message)
  }

  const handleSignOut = async () => {
    setError(null)
    await signOut()
  }

  const avatarUrl =
    typeof user?.user_metadata.avatar_url === 'string' ? user.user_metadata.avatar_url : undefined
  const name =
    (typeof user?.user_metadata.full_name === 'string' && user.user_metadata.full_name) ||
    (typeof user?.user_metadata.name === 'string' && user.user_metadata.name) ||
    user?.email ||
    'Account'
  const syncTitle =
    syncState === 'error'
      ? syncError ?? 'Progress sync failed'
      : syncState === 'loading'
        ? 'Syncing progress'
        : undefined

  const syncIndicator = user ? (
    syncState === 'loading' ? (
      <Loader2 className="h-3.5 w-3.5 animate-spin text-muted" aria-label="Syncing progress" />
    ) : syncState === 'error' ? (
      <span
        className="h-2 w-2 rounded-full bg-red-500"
        title={syncTitle}
        aria-label="Progress sync failed"
      />
    ) : null
  ) : null

  const errorToast = error ? (
    <div
      className="fixed bottom-4 right-4 z-[60] max-w-sm rounded-xl border border-line bg-surface p-3 text-xs text-ink shadow-lift"
      role="alert"
    >
      <div className="flex items-start gap-3">
        <p className="flex-1">{error}</p>
        <button
          type="button"
          onClick={() => setError(null)}
          className="rounded text-muted hover:text-ink focus-ring"
        >
          Dismiss
        </button>
      </div>
    </div>
  ) : null

  if (!configured) {
    return (
      <button
        type="button"
        disabled
        className={
          full
            ? 'btn-secondary w-full justify-start'
            : 'flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-muted opacity-70 focus-ring'
        }
        title="Supabase auth is not configured"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        <span className={full ? 'text-sm' : 'hidden text-xs lg:inline'}>Sign in</span>
      </button>
    )
  }

  if (user) {
    return (
      <>
        <div
          className={
            full
              ? 'flex items-center justify-between gap-3 rounded-md px-3 py-2.5'
              : 'flex items-center gap-1.5'
          }
        >
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-raised text-[11px] font-semibold uppercase text-muted"
              title={user.email ?? name}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt=""
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                initials(name)
              )}
            </span>
            {full && (
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-ink">{name}</span>
                <span className="block truncate text-xs text-muted">{user.email}</span>
              </span>
            )}
            {syncIndicator}
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className={
              full
                ? 'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-muted hover:text-ink focus-ring'
                : 'btn-icon'
            }
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            {full && <span>Sign out</span>}
          </button>
        </div>
        {errorToast}
      </>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={handleSignIn}
        disabled={busy}
        className={
          full
            ? 'flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-sm font-medium text-ink hover:bg-raised focus-ring disabled:opacity-60'
            : 'flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-muted transition-colors hover:border-muted/50 hover:text-ink focus-ring disabled:opacity-60'
        }
        title="Sign in with Google"
      >
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <LogIn className="h-4 w-4" aria-hidden="true" />
        )}
        <span className={full ? '' : 'hidden lg:inline'}>Sign in</span>
      </button>
      {errorToast}
    </>
  )
}
