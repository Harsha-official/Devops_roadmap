import { useEffect, useState } from 'react'
import { LogIn, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'
import { AuthDialog } from './AuthDialog'

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function AuthButton({ full = false, watchRecovery = false }: { full?: boolean; watchRecovery?: boolean }) {
  const { user, configured, passwordRecovery, signOut } = useAuth()
  const { syncState, syncError } = useProgress()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (watchRecovery && passwordRecovery) setOpen(true)
  }, [watchRecovery, passwordRecovery])

  const handleSignOut = async () => {
    setOpen(false)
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
      <span className="text-[10px] text-muted" title={syncTitle}>
        Syncing...
      </span>
    ) : syncState === 'error' ? (
      <span
        className="h-2 w-2 rounded-full bg-red-500"
        title={syncTitle}
        aria-label="Progress sync failed"
      />
    ) : null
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
        <AuthDialog open={open} onClose={() => setOpen(false)} />
      </>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          full
            ? 'flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-sm font-medium text-ink hover:bg-raised focus-ring'
            : 'flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-muted transition-colors hover:border-muted/50 hover:text-ink focus-ring'
        }
        title="Sign in"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        <span className={full ? '' : 'hidden lg:inline'}>Sign in</span>
      </button>
      <AuthDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}
