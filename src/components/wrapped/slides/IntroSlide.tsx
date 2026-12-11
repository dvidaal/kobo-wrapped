import { SlideLayout } from './SlideLayout'

export function IntroSlide({ year }: { year: number }) {
  return (
    <SlideLayout label="Kobo Wrapped">
      <p
        className="reveal tone-accent text-[10px] uppercase tracking-[0.3em]"
        style={{ animationDelay: '60ms' }}
      >
        A year in books
      </p>
      <p
        className="reveal mt-[clamp(0.5rem,3vh,1.5rem)] font-display text-[clamp(3.5rem,min(27vw,30vh),11rem)] leading-[0.82] tracking-[-0.02em]"
        style={{ animationDelay: '140ms' }}
      >
        {year}
      </p>
      <div className="reveal tone-accent-bg mt-[clamp(0.75rem,3vh,1.5rem)] h-1 w-16" style={{ animationDelay: '220ms' }} />
      <p
        className="reveal tone-soft mt-[clamp(0.75rem,3.5vh,2rem)] font-sans text-[clamp(1.15rem,min(4.2vw,4.4vh),1.65rem)] italic leading-[1.35]"
        style={{ animationDelay: '300ms' }}
      >
        Your reading year, in full colour.
      </p>
    </SlideLayout>
  )
}
