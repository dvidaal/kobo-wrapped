import { SlideLayout } from './SlideLayout'

interface QuoteSlideProps {
  highlight: { text: string; bookTitle: string }
}

export function QuoteSlide({ highlight }: QuoteSlideProps) {
  return (
    <SlideLayout eyebrow="You highlighted this" accent="var(--color-rose)">
      <blockquote className="font-display text-[clamp(1.7rem,6vw,2.9rem)] leading-[1.15] text-balance">
        “{highlight.text}”
      </blockquote>
      <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-muted">
        From {highlight.bookTitle}
      </p>
    </SlideLayout>
  )
}
