interface BarProps {
  value: number
  max: number
  delay?: number
}

export function Bar({ value, max, delay = 0 }: BarProps) {
  const width = value > 0 && max > 0 ? Math.max(4, Math.round((value / max) * 100)) : 0

  return (
    <div className="tone-line-bg mt-2 h-[3px] w-full overflow-hidden rounded-full" aria-hidden="true">
      <div
        className="bar-grow tone-accent-bg h-full rounded-full"
        style={{ width: `${width}%`, animationDelay: `${delay}ms` }}
      />
    </div>
  )
}
