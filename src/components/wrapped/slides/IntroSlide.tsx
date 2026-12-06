import { SlideLayout } from './SlideLayout'

export function IntroSlide({ year }: { year: number }) {
  return (
    <SlideLayout eyebrow="Kobo Wrapped" accent="var(--color-ember)">
      <p className="font-display text-[clamp(5rem,26vw,12rem)] leading-[0.82] tracking-tight">
        {year}
      </p>
      <p className="mt-4 max-w-sm font-display text-3xl italic leading-tight text-cream/80 sm:text-4xl">
        Your reading year, in a story.
      </p>
      <p className="mt-10 text-[10px] uppercase tracking-[0.3em] text-muted">Swipe to begin</p>
    </SlideLayout>
  )
}
