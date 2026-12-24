import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Phone, CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GuaranteeBadge } from "@/components/site/GuaranteeBadge";
import { getSiteSettings } from "@/lib/site.functions";
import { absUrl, DEFAULT_OG_IMAGE, twitterMeta } from "@/lib/seo";
import {
  DiagnosticsIcon,
  PricingIcon,
  SameDayIcon,
  WarrantyIcon,
} from "@/components/site/icons/WhyChooseIcons";
import { BOOKING_URL } from "@/lib/site-data";

const ADVANTAGES = [
  {
    icon: DiagnosticsIcon,
    title: "Accurate Diagnostics",
    body: "We find the real fault before quoting — no guesswork, no unnecessary parts.",
  },
  {
    icon: PricingIcon,
    title: "Transparent Pricing",
    body: "$95 diagnostic fee, waived when you complete the repair with us. No surprise charges.",
  },
  {
    icon: SameDayIcon,
    title: "Same-Day Service",
    body: "No heat? Call early — same-day visits depend on technician availability.",
  },
  {
    icon: WarrantyIcon,
    title: "Warranty on All Work",
    body: "Labor and parts covered by warranty for 90 days to 6 months, depending on the repair.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Call or book online",
    body: "Tell us what's happening — no heat, short cycling, strange noises — and we'll get you on the schedule.",
  },
  {
    step: "02",
    title: "On-site diagnosis",
    body: "A technician inspects the furnace and identifies the actual cause.",
  },
  {
    step: "03",
    title: "Upfront price, no surprises",
    body: "We explain what's wrong and quote the repair before touching a single part.",
  },
  {
    step: "04",
    title: "Repair",
    body: "We complete the repair and check that the furnace heats and cycles properly.",
  },
];

const SYMPTOM_FIXES = [
  "No heat",
  "Blowing cold air",
  "Won't turn on",
  "Turns on and off too often",
  "Weak airflow",
  "Banging, rattling or squealing noises",
];

const PART_FIXES = [
  "Ignitors and flame sensors",
  "Thermostats",
  "Blower motors and capacitors",
  "Control boards",
  "Limit and pressure switches",
  "Inducer motors",
];

const FAQS = [
  {
    q: "How much is the diagnostic fee?",
    a: "$95, and it's waived when you complete the repair with us — you only pay for the fix.",
  },
  {
    q: "Do you offer same-day repair?",
    a: "Often, yes — same-day service depends on technician availability that day, so call early for the best chance.",
  },
  {
    q: "What should I check before calling?",
    a: "Make sure the thermostat is set to heat, the furnace power switch and breaker are on, and the air filter isn't clogged. If it still doesn't heat, call us.",
  },
  {
    q: "What if I smell gas?",
    a: "Leave the home right away, don't use switches or flames, and call 911 or your gas utility from outside. Call us for the furnace after the utility says it is safe.",
  },
  {
    q: "Is the repair covered by a warranty?",
    a: "Yes. Labor and parts are covered by warranty for 90 days to 6 months, depending on the repair.",
  },
];

const AREAS = [
  "Chicago",
  "Lincoln Park",
  "Evanston",
  "Wilmette",
  "Winnetka",
  "Glenview",
  "Highland Park",
  "Lake Forest",
];

// Standalone ad landing page for paid traffic — no site nav or footer (see
// __root.tsx's isLandingPage branch). Noindexed like the other /lp/ pages.
export const Route = createFileRoute("/lp/furnace-repair")({
  head: () => {
    const title = "Furnace Repair Chicago | No Heat? Call MIR";
    const description =
      "Furnace repair in Chicago and North Shore suburbs — no heat, cold air, short cycling. $95 diagnostic, waived when we complete the repair.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: absUrl("/lp/furnace-repair") },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        ...twitterMeta(title, description, DEFAULT_OG_IMAGE),
      ],
      links: [{ rel: "canonical", href: absUrl("/lp/furnace-repair") }],
    };
  },
  component: FurnaceRepairLanding,
});

function FurnaceRepairLanding() {
  const { data: settings } = useQuery({
    queryKey: ["site-settings"],
    queryFn: () => getSiteSettings(),
  });
  const phone = settings?.phone ?? "+1 (872) 291-4888";
  const telHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Slim top bar — logo + click-to-call only, no nav menu. */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo-mir.webp"
              alt="MIR Appliance Repair"
              width={640}
              height={320}
              className="h-12 w-auto flex-shrink-0"
            />
          </Link>
          <a href={telHref}>
            <Button size="sm" className="gap-2">
              <Phone className="h-4 w-4" /> {phone}
            </Button>
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-20">
          <div>
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
              Chicago · Same-day service available
            </span>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Furnace <span className="text-accent">Repair</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              No heat, cold air or a furnace that keeps shutting off? Upfront pricing and a
              technician who explains the actual problem — not just a bill.
            </p>

            <ul className="mt-6 space-y-2 text-sm">
              {[
                "Chicago and North Shore suburbs",
                "$95 diagnostic fee — waived when we complete the repair",
                "Open daily, 8 AM to midnight",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" aria-hidden /> {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={telHref}>
                <Button size="lg" className="gap-2">
                  <Phone className="h-4 w-4" /> Call {phone}
                </Button>
              </a>
              <a href={BOOKING_URL}>
                <Button size="lg" variant="outline">
                  Book Online
                </Button>
              </a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Call early for the best chance of a same-day visit.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST BAND */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-5xl px-4 py-6 md:px-8">
          <div className="flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-0 sm:divide-x sm:divide-primary-foreground/20">
            {[
              "Open Daily 8 AM – Midnight",
              "Upfront Pricing",
              "$95 Diagnostic — Waived on Repair",
              "Warranty on All Work",
            ].map((t) => (
              <span
                key={t}
                className="flex items-center gap-2 px-4 py-1 text-xs font-semibold uppercase tracking-wide sm:text-[11px]"
              >
                <ShieldCheck className="h-4 w-4 flex-shrink-0 text-accent" aria-hidden /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-14 md:px-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            Why Chicago homeowners <span className="text-accent">choose us</span>
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((a) => (
              <div key={a.title} className="rounded-lg border border-border bg-card p-5">
                <a.icon className="h-8 w-8 text-accent" aria-hidden />
                <h3 className="mt-3 text-base font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8">
        <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
          How it <span className="text-accent">works</span>
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.step} className="rounded-lg border border-border bg-card p-6">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Step {s.step}
              </span>
              <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE FIX */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-14 md:px-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            What we <span className="text-accent">fix</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
            Furnace repair for the most common heating problems in Chicago homes:
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Symptoms we fix
              </h3>
              <div className="mt-4 space-y-2">
                {SYMPTOM_FIXES.map((f) => (
                  <div
                    key={f}
                    className="flex items-start gap-2 rounded-lg border border-border bg-card p-3 text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent"
                      aria-hidden
                    />{" "}
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Parts we repair & replace
              </h3>
              <div className="mt-4 space-y-2">
                {PART_FIXES.map((f) => (
                  <div
                    key={f}
                    className="flex items-start gap-2 rounded-lg border border-border bg-card p-3 text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent"
                      aria-hidden
                    />{" "}
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="mx-auto max-w-5xl px-4 py-14 text-center md:px-8">
        <GuaranteeBadge className="mx-auto" />
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-2xl px-4 py-14 md:px-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            Common <span className="text-accent">questions</span>
          </h2>
          <Accordion type="single" collapsible className="mt-8 w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* AREAS */}
      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8">
        <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
          Areas we <span className="text-accent">cover</span>
        </h2>
        <ul className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          {AREAS.map((a) => (
            <li key={a} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden /> {a}
            </li>
          ))}
        </ul>
      </section>

      {/* FINAL CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:px-8">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Get your heat <span className="text-accent">back on</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/75">
            Call now for same-day availability, or book your visit online. $95 diagnostic — waived
            when we complete the repair.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={telHref}>
              <Button size="lg" className="gap-2 bg-white text-primary hover:bg-white/90">
                <Phone className="h-4 w-4" /> Call {phone}
              </Button>
            </a>
            <a href={BOOKING_URL}>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Book Online
              </Button>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center text-xs text-muted-foreground md:px-8">
          © {new Date().getFullYear()} MIR Appliance Repair. Independent appliance repair service.
        </div>
      </footer>

      {/* Sticky mobile CTA bar — this page has no site-wide sticky CTA
          (that's suppressed for /lp/ routes in __root.tsx), so it brings
          its own with both paths to convert. */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-background p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.1)] md:hidden">
        <a href={telHref} className="flex-1">
          <Button size="lg" className="w-full gap-2">
            <Phone className="h-4 w-4" /> Call Now
          </Button>
        </a>
        <a href={BOOKING_URL} className="flex-1">
          <Button size="lg" variant="outline" className="w-full">
            Book Online
          </Button>
        </a>
      </div>
    </div>
  );
}
