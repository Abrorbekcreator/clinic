import Link from "next/link";
import { articles, formatDate } from "@/lib/blog";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Card, SectionHeading, Glow } from "@/components/ui/Primitives";
import { IconArrowRight, IconArrowUpRight, IconClock } from "@/components/ui/Icons";

export function Journal() {
  const [lead, ...rest] = articles;

  return (
    <section id="journal" className="relative scroll-mt-28 py-24 md:py-32">
      <Glow className="top-16 right-0 size-[32rem]" />

      <div className="container-page relative">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            className="md:max-w-2xl"
            eyebrow="Eye health journal"
            title={
              <>
                Written by the surgeon,
                <span className="text-gradient-gold"> not by a marketing team.</span>
              </>
            }
            lead="Practical, evidence-based articles on protecting your sight — the same explanations given in consultation, written down so you can read them at your own pace."
          />
          <Reveal delay={220}>
            <ButtonLink href="/blog" variant="ghost">
              All articles
              <IconArrowRight className="size-4 transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-1" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* lead article */}
          <Reveal className="lg:col-span-7">
            <Link href={`/blog/${lead.slug}`} className="group block h-full">
              <Card className="flex h-full flex-col overflow-hidden">
                <div
                  className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${lead.accent} dark:opacity-90`}
                >
                  <ArticleGlyph />
                  <span className="absolute top-5 left-5 rounded-full bg-[#faf8f3]/85 px-3.5 py-1.5 text-[0.72rem] font-medium tracking-wide text-[#1c1a17] backdrop-blur-sm">
                    {lead.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3 text-[0.76rem] text-ink-muted">
                    <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                    <span className="size-1 rounded-full bg-ink-muted/50" />
                    <span className="inline-flex items-center gap-1.5">
                      <IconClock className="size-3.5" />
                      {lead.readingTime} min read
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[clamp(1.5rem,2.6vw,1.95rem)] leading-snug tracking-[-0.015em] text-balance transition-colors duration-400 group-hover:text-gold-deep dark:group-hover:text-gold">
                    {lead.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.94rem] leading-relaxed text-ink-soft text-pretty">
                    {lead.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.88rem] font-medium text-gold-deep dark:text-gold">
                    Read the article
                    <IconArrowUpRight className="size-4 transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Card>
            </Link>
          </Reveal>

          {/* stacked list */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {rest.slice(0, 4).map((a, i) => (
              <Reveal key={a.slug} delay={80 + i * 80}>
                <Link href={`/blog/${a.slug}`} className="group block">
                  <Card className="flex items-start gap-5 p-5">
                    <span
                      className={`grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${a.accent}`}
                    >
                      <span className="font-display text-lg text-[#3a3123]">
                        {String(i + 2).padStart(2, "0")}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.72rem] font-medium tracking-wide text-gold-deep dark:text-gold">
                        {a.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-[1.12rem] leading-snug text-pretty transition-colors duration-400 group-hover:text-gold-deep dark:group-hover:text-gold">
                        {a.title}
                      </h3>
                      <p className="mt-2 flex items-center gap-2.5 text-[0.74rem] text-ink-muted">
                        <time dateTime={a.date}>{formatDate(a.date)}</time>
                        <span className="size-1 rounded-full bg-ink-muted/50" />
                        {a.readingTime} min read
                      </p>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Decorative concentric-iris motif used as article artwork. */
function ArticleGlyph() {
  return (
    <svg
      viewBox="0 0 600 340"
      className="absolute inset-0 size-full text-[#8c7440]/25"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g fill="none" stroke="currentColor">
        <circle cx="440" cy="170" r="150" strokeWidth="1" strokeDasharray="2 10" />
        <circle cx="440" cy="170" r="112" strokeWidth="1.25" />
        <circle cx="440" cy="170" r="74" strokeWidth="1.25" strokeDasharray="26 12" />
        <circle cx="440" cy="170" r="36" strokeWidth="1.5" />
        <path d="M180 170c60-86 128-130 200-130" strokeWidth="1" strokeDasharray="4 12" />
        <path d="M120 250c48-30 96-44 144-42" strokeWidth="1" strokeDasharray="4 12" />
      </g>
      <circle cx="440" cy="170" r="14" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
