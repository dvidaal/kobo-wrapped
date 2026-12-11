import { SlideLayout } from './SlideLayout'

interface QuoteSlideProps {
  highlight: { text: string; bookTitle: string }
}

function sizeFor(text: string): string {
  if (text.length > 220) {
    return 'text-[clamp(1rem,min(2.9vw,3.9vh),1.5rem)]'
  }
  if (text.length > 120) {
    return 'text-[clamp(1.1rem,min(3.6vw,4.6vh),1.85rem)]'
  }
  return 'text-[clamp(1.25rem,min(4.4vw,5.6vh),2.35rem)]'
}

export function QuoteSlide({ highlight }: QuoteSlideProps) {
  return (
    <SlideLayout label="A line worth keeping">
      <span
        aria-hidden="true"
        className="tone-accent pointer-events-none absolute -top-12 right-0 -z-10 select-none font-serif text-[clamp(6rem,20vw,10rem)] leading-none opacity-15"
      >
        ”
      </span>
      <div
        className="reveal tone-accent-bg h-px w-10"
        style={{ animationDelay: '60ms' }}
      />
      <blockquote
        className={`quote-wipe mt-6 break-words font-display font-light leading-[1.3] tracking-[-0.01em] text-balance ${sizeFor(
          highlight.text,
        )}`}
        style={{ animationDelay: '160ms' }}
      >
        “{highlight.text}”
      </blockquote>
      <p
        className="reveal tone-muted mt-6 text-[10px] uppercase tracking-[0.2em]"
        style={{ animationDelay: '320ms' }}
      >
        From <span className="tone-accent">{highlight.bookTitle}</span>
      </p>
    </SlideLayout>
  )
}
