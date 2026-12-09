export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.round(minutes / 60)
  if (hours < 10) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return m ? `${h}h ${m}m` : `${h}h`
  }
  return `${Math.round(hours)}h`
}

export function formatHours(minutes: number): string {
  const hours = Math.round(minutes / 60)
  return `${hours} hours`
}

export function formatLongHours(minutes: number): string {
  const hours = Math.round(minutes / 60)
  if (hours < 40) return `${hours} hours`
  return `${Math.round(hours / 10) * 10} hours`
}

export function pct(done: number, total: number): number {
  if (total === 0) return 0
  return Math.round((done / total) * 100)
}

export function plural(count: number, singular: string, pluralForm?: string): string {
  return count === 1 ? singular : (pluralForm ?? `${singular}s`)
}

export function todayKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function dayDiff(a: string, b: string): number {
  const timeA = new Date(`${a}T00:00:00`).getTime()
  const timeB = new Date(`${b}T00:00:00`).getTime()
  return Math.round((timeB - timeA) / 86_400_000)
}
