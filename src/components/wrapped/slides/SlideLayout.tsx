import type { ReactNode } from 'react'

interface SlideLayoutProps {
  eyebrow: string
  accent: string
  children: ReactNode
}

export function SlideLayout({ eyebrow, accent, children }: SlideLayoutProps) {
  return (
    <section className="relative flex w-full flex-1 flex-col justify-center overflow-hidden px-6 py-8 sm:px-12">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 h-[85vmin] w-[85vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px]"
          style={{ backgroundColor: accent }}
        />
      </div>
      <div className="relative mx-auto w-full max-w-2xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em]" style={{ color: accent }}>
          {eyebrow}
        </p>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}
