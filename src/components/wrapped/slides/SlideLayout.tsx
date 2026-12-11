import type { ReactNode } from 'react'

interface SlideLayoutProps {
  label: string
  children: ReactNode
  backdrop?: ReactNode
}

export function SlideLayout({ label, children, backdrop }: SlideLayoutProps) {
  return (
    <section className="slide-surface gutter flex min-h-full w-full flex-1 flex-col pb-2 pt-[clamp(0.6rem,3.5vh,2.5rem)]">
      {backdrop}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col">
        <header className="tone-line border-b pb-2">
          <span className="tone-muted text-[10px] uppercase tracking-[0.3em]">{label}</span>
        </header>
        <div className="flex flex-1 flex-col py-[clamp(0.25rem,3vh,2rem)]">
          <div className="relative my-auto flex flex-col">{children}</div>
        </div>
      </div>
    </section>
  )
}
