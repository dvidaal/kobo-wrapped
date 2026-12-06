const standard = new Intl.NumberFormat('en-US')
const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export function formatNumber(value: number): string {
  return standard.format(Math.round(value))
}

export function formatCompact(value: number): string {
  return compact.format(value)
}

export function formatReadingTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return '0m'
  }

  const totalMinutes = Math.round(seconds / 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours === 0) {
    return `${minutes}m`
  }
  if (minutes === 0) {
    return `${hours}h`
  }
  return `${hours}h ${minutes}m`
}
