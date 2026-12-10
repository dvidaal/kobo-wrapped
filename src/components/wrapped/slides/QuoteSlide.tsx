import { SlideLayout } from './SlideLayout'

interface QuoteSlideProps {
  highlight: { text: string; bookTitle: string }
}

function sizeFor(text: string): string {
  if (text.length > 220) {
    return 'text-[clamp(1.15rem,min(3.4vw,4.4vh),1.75rem)]'
  }
  if (text.length > 120) {
    return 'text-[clamp(1.4rem,min(4.6vw,5.6vh),2.4rem)]'
  }
  return 'text-[clamp(1.7rem,min(6vw,7vh),3.2rem)]'
}

export function QuoteSlide({ highlight }: QuoteSlideProps) {
  return (
    <SlideLayout label="A line worth keeping">
      <div className="h-px w-10 bg-accent" />
      <blockquote
        className={`mt-6 break-words font-display leading-[1.18] text-balance ${sizeFor(
          highlight.text,
        )}`}
      >
        “{highlight.text}”
      </blockquote>
      <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-muted">
        From {highlight.bookTitle}
      </p>
    </SlideLayout>
  )
}
