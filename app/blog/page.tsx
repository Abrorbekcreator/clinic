import type { Metadata } from "next";
import Link from "next/link";
import { articles, formatDate } from "@/lib/blog";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Card, Eyebrow, Glow } from "@/components/ui/Primitives";
import { IconArrowRight, IconArrowUpRight, IconClock } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Eye health journal",
  description:
    "Evidence-based articles on eye care, vision protection, cataracts, glaucoma, dry eyes, computer vision syndrome and children's eye health — written by a consultant ophthalmic surgeon.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Eye health journal · ${site.clinic.name}`,
    description:
      "Practical, evidence-based writing on protecting your sight, by a consultant ophthalmic surgeon.",
    url: `${site.url}/blog`,
    type: "website",
  },
};

export default function BlogIndex() {
  return (
    <div className="relative pt-32 pb-24 md:pt-40 md:pb-32">
      <Glow className="-top-20 -left-32 size-[34rem]" />
      <Glow className="top-40 -right-32 size-[30rem]" from="rgba(213,199,170,0.4)" />

      <div className="container-page relative">
        <div className="max-w-3xl">
          <div className="animate-fade-up">
            <Eyebrow>Eye health journal</Eyebrow>
          </div>
          <h1
            className="animate-fade-up mt-7 font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1.05] tracking-[-0.025em] text-balance"
            style={{ animationDelay: "90ms" }}
          >
            Everything worth knowing about
            <span className="text-gradient-gold"> protecting your sight.</span>
          </h1>
          <p
            className="animate-fade-up mt-7 text-[1.06rem] leading-[1.78] text-ink-soft text-pretty"
            style={{ animationDelay: "180ms" }}
          >
            The explanations {site.doctor.name} gives in consultation, written
            down. No supplements to sell, no miracle cures — just what the
            evidence actually supports, in plain language.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 70}>
              <Link href={`/blog/${a.slug}`} className="group block h-full">
                <Card className="flex h-full flex-col overflow-hidden">
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${a.accent}`}
                  >
                    <svg
                      viewBox="0 0 400 250"
                      className="absolute inset-0 size-full text-[#8c7440]/25"
                      aria-hidden="true"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <g fill="none" stroke="currentColor">
                        <circle cx="300" cy="125" r="108" strokeWidth="1" strokeDasharray="2 9" />
                        <circle cx="300" cy="125" r="78" strokeWidth="1.15" />
                        <circle cx="300" cy="125" r="48" strokeWidth="1.15" strokeDasharray="20 10" />
                        <circle cx="300" cy="125" r="22" strokeWidth="1.4" />
                      </g>
                      <circle cx="300" cy="125" r="9" fill="currentColor" opacity="0.5" />
                    </svg>
                    <span className="absolute top-4 left-4 rounded-full bg-[#faf8f3]/85 px-3 py-1.5 text-[0.7rem] font-medium tracking-wide text-[#1c1a17] backdrop-blur-sm">
                      {a.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2.5 text-[0.74rem] text-ink-muted">
                      <time dateTime={a.date}>{formatDate(a.date)}</time>
                      <span className="size-1 rounded-full bg-ink-muted/50" />
                      <span className="inline-flex items-center gap-1.5">
                        <IconClock className="size-3.5" />
                        {a.readingTime} min
                      </span>
                    </div>
                    <h2 className="mt-3.5 font-display text-[1.3rem] leading-snug tracking-[-0.01em] text-balance transition-colors duration-400 group-hover:text-gold-deep dark:group-hover:text-gold">
                      {a.title}
                    </h2>
                    <p className="mt-3 flex-1 text-[0.89rem] leading-relaxed text-ink-soft text-pretty">
                      {a.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-gold-deep dark:text-gold">
                      Read
                      <IconArrowUpRight className="size-3.5 transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="glass mt-16 flex flex-col items-center gap-6 rounded-[var(--radius-xl3)] px-8 py-12 text-center shadow-[var(--shadow-soft)]">
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-snug text-balance">
              Reading about it is no substitute for being examined.
            </h2>
            <p className="max-w-xl text-[0.98rem] leading-relaxed text-ink-soft text-pretty">
              Most sight-threatening conditions are silent until they are
              advanced. A complete examination takes forty minutes.
            </p>
            <ButtonLink href="/#booking" size="lg">
              Book Appointment
              <IconArrowRight className="size-[1.05rem] transition-transform duration-500 group-hover:translate-x-1" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
