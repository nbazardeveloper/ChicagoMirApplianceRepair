import { Star } from "lucide-react";
import { TopProBadge } from "@/components/site/TopProBadge";
import {
  THUMBTACK_RATING,
  THUMBTACK_REVIEW_COUNT,
  THUMBTACK_URL,
  thumbtackReviews,
} from "@/lib/site-data";

function Stars({ className }: { className?: string }) {
  return (
    <span className={className} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="inline h-4 w-4 fill-[#f6b72c] text-[#f6b72c]" aria-hidden />
      ))}
    </span>
  );
}

export function ThumbtackReviews() {
  return (
    <section className="border-y border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Rated <span className="text-accent">{THUMBTACK_RATING.toFixed(1)}</span> by our
              customers
            </h2>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Stars />
              <span>
                Exceptional {THUMBTACK_RATING.toFixed(1)} · {THUMBTACK_REVIEW_COUNT} reviews on
                Thumbtack
              </span>
            </p>
          </div>
          <TopProBadge compact />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {thumbtackReviews.map((r) => (
            <figure
              key={r.name + r.date}
              className="flex flex-col rounded-lg border border-border bg-background p-5"
            >
              <Stars />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">{r.name}</span> · {r.date} · Hired
                on Thumbtack
                <span className="mt-1 block">{r.details}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <a
          href={THUMBTACK_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-6 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          Read all {THUMBTACK_REVIEW_COUNT} reviews on Thumbtack →
        </a>
      </div>
    </section>
  );
}
