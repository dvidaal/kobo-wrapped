import { SlideLayout } from './SlideLayout'

export function IntroSlide({ year }: { year: number }) {
  return (
    <SlideLayout label="Kobo Wrapped">
      <p className="text-[10px] uppercase tracking-[0.3em] text-accent">A year in books</p>
      <p className="mt-6 font-display text-[clamp(5rem,min(32vw,40vh),13rem)] leading-[0.78] tracking-[-0.02em]">
        {year}
      </p>
      <p className="mt-6 font-display text-2xl italic leading-[1.25] text-ink-soft sm:mt-8 sm:text-3xl [@media(max-height:560px)]:mt-3">
        Your reading year, quietly told.
      </p>
    </SlideLayout>
  )
}
