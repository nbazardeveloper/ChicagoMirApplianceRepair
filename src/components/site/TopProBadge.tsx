import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  THUMBTACK_RATING,
  THUMBTACK_REVIEW_COUNT,
  THUMBTACK_TOP_PRO_YEARS,
  THUMBTACK_URL,
} from "@/lib/site-data";

const BUMPS = 14;
const bumpPoints = Array.from({ length: BUMPS }, (_, i) => {
  const a = (i / BUMPS) * Math.PI * 2;
  return { cx: 50 + 38 * Math.cos(a), cy: 50 + 38 * Math.sin(a) };
});
const starPoints = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 === 0 ? 17 : 7;
  const a = -Math.PI / 2 + (i * Math.PI) / 5;
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

/** Scalloped blue seal with a gold star — the Thumbtack "Top Pro" icon. */
export function TopProSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g fill="#009fd9">
        {bumpPoints.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r="11" />
        ))}
        <circle cx="50" cy="50" r="38" />
      </g>
      <circle cx="50" cy="50" r="30" fill="#2bb3ea" stroke="#ffffff" strokeWidth="3" />
      <polygon points={starPoints} fill="#f6b72c" />
    </svg>
  );
}

interface Props {
  className?: string;
  /** "dark" for photo/dark backgrounds (hero), "light" for page sections. */
  variant?: "light" | "dark";
  /** Compact single-row version used in landing-page heroes and the footer. */
  compact?: boolean;
}

export function TopProBadge({ className, variant = "light", compact = false }: Props) {
  const dark = variant === "dark";
  const years = THUMBTACK_TOP_PRO_YEARS;

  if (compact) {
    return (
      <a
        href={THUMBTACK_URL}
        target="_blank"
        rel="noreferrer noopener"
        className={cn(
          "inline-flex w-fit items-center gap-3 rounded-lg border px-4 py-3",
          dark ? "border-white/20 bg-black/40 backdrop-blur-sm" : "border-accent/30 bg-accent/5",
          className,
        )}
      >
        <span className="flex items-center gap-1.5">
          {years.map((y) => (
            <TopProSeal key={y} className="h-9 w-9 flex-shrink-0" />
          ))}
        </span>
        <span>
          <span
            className={cn("block text-sm font-semibold leading-tight", dark && "text-white")}
          >
            Thumbtack Top Pro
          </span>
          <span
            className={cn(
              "mt-0.5 block text-xs",
              dark ? "text-white/70" : "text-muted-foreground",
            )}
          >
            {years.join(" & ")} · {THUMBTACK_RATING.toFixed(1)}
            <Star className="mx-0.5 inline h-3 w-3 -translate-y-px fill-[#f6b72c] text-[#f6b72c]" aria-hidden />
            · {THUMBTACK_REVIEW_COUNT} reviews
          </span>
        </span>
      </a>
    );
  }

  return (
    <a
      href={THUMBTACK_URL}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        "block w-fit max-w-sm rounded-lg border px-4 py-3",
        dark ? "border-white/20 bg-black/40 backdrop-blur-sm" : "border-accent/30 bg-accent/5",
        className,
      )}
    >
      <p
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold leading-tight",
          dark && "text-white",
        )}
      >
        <span role="img" aria-label="5 out of 5 stars" className="inline-flex">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="h-4 w-4 fill-[#f6b72c] text-[#f6b72c]" aria-hidden />
          ))}
        </span>
        <span>
          {THUMBTACK_RATING.toFixed(1)} · {THUMBTACK_REVIEW_COUNT} reviews on Thumbtack
        </span>
      </p>
      <p className={cn("mt-3 text-sm font-semibold leading-tight", dark && "text-white")}>
        Top Pro status
      </p>
      <p
        className={cn("mt-1 text-xs leading-snug", dark ? "text-white/75" : "text-muted-foreground")}
      >
        Top Pros are among the highest-rated, most popular professionals on Thumbtack.
      </p>
      <div className="mt-3 flex items-start gap-4">
        {years.map((y) => (
          <div key={y} className="flex flex-col items-center gap-1">
            <TopProSeal className="h-12 w-12" />
            <span className={cn("text-xs", dark ? "text-white/80" : "text-muted-foreground")}>
              {y}
            </span>
          </div>
        ))}
      </div>
      <p
        className={cn(
          "mt-3 text-xs font-medium underline underline-offset-4",
          dark ? "text-white" : "text-accent",
        )}
      >
        View our Thumbtack profile →
      </p>
    </a>
  );
}
