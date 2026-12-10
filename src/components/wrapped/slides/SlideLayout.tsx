import type { ReactNode } from 'react'

interface SlideLayoutProps {
  label: string
  children: ReactNode
}

export function SlideLayout({ label, children }: SlideLayoutProps) {
  return (
    <section className="gutter flex min-h-full w-full flex-1 flex-col pb-2 pt-6 sm:pt-10 [@media(max-height:560px)]:pt-3">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col">
        <header className="border-b border-line pb-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted">{label}</span>
        </header>
        <div className="flex flex-1 flex-col py-6 sm:py-8 [@media(max-height:560px)]:py-3">
          <div className="my-auto flex flex-col">{children}</div>
        </div>
      </div>
    </section>
  )
}
