import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, formatDate, getArticle } from "@/lib/blog";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Card, Divider, Glow } from "@/components/ui/Primitives";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconClock,
  IconTelegram,
  IconUser,
} from "@/components/ui/Icons";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `${site.url}/blog/${article.slug}`,
      publishedTime: article.date,
      authors: [site.doctor.name],
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

/** Renders the lightweight body format: "## " headings, "- " bullets, paragraphs. */
function ArticleBody({ body }: { body: string[] }) {
  const blocks: React.ReactNode[] = [];
  let bullets: string[] = [];

  const flush = (key: string) => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={key} className="my-6 flex flex-col gap-3 pl-1">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-gold" />
            <span>{b}</span>
          </li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  body.forEach((line, i) => {
    if (line.startsWith("- ")) {
      bullets.push(line.slice(2));
      return;
    }
    flush(`ul-${i}`);

    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={i}
          className="mt-12 mb-4 font-display text-[clamp(1.5rem,3vw,2rem)] leading-snug tracking-[-0.015em] text-balance"
        >
          {line.slice(3)}
        </h2>,
      );
    } else {
      blocks.push(
        <p key={i} className="my-5 text-pretty">
          {line}
        </p>,
      );
    }
  });
  flush("ul-end");

  return (
    <div className="text-[1.04rem] leading-[1.82] text-ink-soft">{blocks}</div>
  );
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    articleSection: article.category,
    inLanguage: "en",
    url: `${site.url}/blog/${article.slug}`,
    author: {
      "@type": "Physician",
      name: site.doctor.name,
      honorificSuffix: site.doctor.credentials,
    },
    publisher: { "@type": "MedicalClinic", name: site.clinic.name },
    mainEntityOfPage: `${site.url}/blog/${article.slug}`,
  };

  return (
    <article className="relative pt-32 pb-24 md:pt-40 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Glow className="-top-16 -left-32 size-[32rem]" />

      <div className="container-page relative">
        {/* breadcrumb */}
        <nav aria-label="Breadcrumb" className="animate-fade-up">
          <ol className="flex items-center gap-2 text-[0.82rem] text-ink-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-gold">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="transition-colors hover:text-gold">
                Journal
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="truncate text-ink-soft">{article.category}</li>
          </ol>
        </nav>

        <header className="mx-auto mt-8 max-w-3xl">
          <span
            className="animate-fade-up inline-flex rounded-full border border-gold/25 bg-gold/[0.07] px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-gold-deep uppercase dark:text-gold"
            style={{ animationDelay: "60ms" }}
          >
            {article.category}
          </span>
          <h1
            className="animate-fade-up mt-6 font-display text-[clamp(2.2rem,5.4vw,3.6rem)] leading-[1.06] tracking-[-0.025em] text-balance"
            style={{ animationDelay: "120ms" }}
          >
            {article.title}
          </h1>
          <p
            className="animate-fade-up mt-6 text-[1.1rem] leading-[1.7] text-ink-soft text-pretty"
            style={{ animationDelay: "180ms" }}
          >
            {article.excerpt}
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-line py-5"
            style={{ animationDelay: "240ms" }}
          >
            <span className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d]">
                <IconUser className="size-[1.05rem]" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.88rem] font-medium">
                  {site.doctor.name}
                </span>
                <span className="block text-[0.76rem] text-ink-muted">
                  {site.doctor.credentials} · {site.doctor.title}
                </span>
              </span>
            </span>
            <span className="text-[0.82rem] text-ink-muted">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[0.82rem] text-ink-muted">
              <IconClock className="size-3.5" />
              {article.readingTime} min read
            </span>
          </div>
        </header>

        {/* artwork */}
        <div
          className={`animate-fade-up mx-auto mt-10 aspect-[21/9] max-w-4xl overflow-hidden rounded-[var(--radius-xl3)] bg-gradient-to-br ${article.accent}`}
          style={{ animationDelay: "300ms" }}
        >
          <svg
            viewBox="0 0 840 360"
            className="size-full text-[#8c7440]/25"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <g fill="none" stroke="currentColor">
              <circle cx="640" cy="180" r="158" strokeWidth="1" strokeDasharray="2 10" />
              <circle cx="640" cy="180" r="118" strokeWidth="1.2" />
              <circle cx="640" cy="180" r="78" strokeWidth="1.2" strokeDasharray="26 12" />
              <circle cx="640" cy="180" r="38" strokeWidth="1.5" />
              <path d="M120 250c80-96 172-146 264-150" strokeWidth="1" strokeDasharray="4 12" />
              <path d="M60 300c72-44 144-64 216-60" strokeWidth="1" strokeDasharray="4 12" />
            </g>
            <circle cx="640" cy="180" r="15" fill="currentColor" opacity="0.5" />
          </svg>
        </div>

        {/* body */}
        <div className="mx-auto mt-12 max-w-3xl">
          <ArticleBody body={article.body} />

          <div className="mt-12 rounded-[var(--radius-xl2)] border border-gold/25 bg-gold/[0.06] p-6">
            <p className="text-[0.86rem] leading-relaxed text-ink-soft text-pretty">
              <strong className="font-medium text-ink">Medical disclaimer.</strong>{" "}
              This article is general education, not a diagnosis or a treatment
              plan. Eye conditions vary enormously between individuals — please
              have any symptom assessed in person before acting on anything you
              read here.
            </p>
          </div>

          {/* CTA */}
          <div className="glass mt-8 flex flex-col items-start gap-5 rounded-[var(--radius-xl2)] p-7 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-[1.45rem] leading-snug text-balance">
                Have a question about your own eyes?
              </h2>
              <p className="mt-2 text-[0.9rem] text-ink-soft text-pretty">
                Book a complete examination, or message the clinic directly.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href="/#booking">Book Appointment</ButtonLink>
              <ButtonLink
                href={site.contact.telegramHref}
                variant="ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconTelegram className="size-4" />
                Telegram
              </ButtonLink>
            </div>
          </div>
        </div>

        <Divider className="mx-auto my-16 max-w-4xl" />

        {/* related */}
        <section className="mx-auto max-w-6xl">
          <h2 className="text-center font-display text-[clamp(1.6rem,3.2vw,2.2rem)] tracking-[-0.015em]">
            Continue reading
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <Link href={`/blog/${a.slug}`} className="group block h-full">
                  <Card className="flex h-full flex-col p-6">
                    <p className="text-[0.72rem] font-medium tracking-wide text-gold-deep dark:text-gold">
                      {a.category}
                    </p>
                    <h3 className="mt-2.5 flex-1 font-display text-[1.15rem] leading-snug text-pretty transition-colors duration-400 group-hover:text-gold-deep dark:group-hover:text-gold">
                      {a.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] text-ink-muted">
                      {a.readingTime} min read
                      <IconArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <ButtonLink href="/blog" variant="ghost">
              All articles
              <IconArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </ButtonLink>
          </div>
        </section>
      </div>
    </article>
  );
}
