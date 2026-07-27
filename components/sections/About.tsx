import Image from "next/image";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Card, Eyebrow, Glow } from "@/components/ui/Primitives";
import { IconAward, IconCheck, IconSparkle } from "@/components/ui/Icons";

const timeline = [
  {
    year: "2008",
    title: "Doctor of Medicine",
    org: "University of Vienna, Faculty of Medicine — graduated summa cum laude",
  },
  {
    year: "2013",
    title: "Ophthalmology residency",
    org: "Moorfields Eye Hospital, London — anterior segment and glaucoma",
  },
  {
    year: "2016",
    title: "PhD, corneal biomechanics",
    org: "Doctoral thesis on refractive stability after lenticule extraction",
  },
  {
    year: "2018",
    title: "Fellowship in cataract & refractive surgery",
    org: "Wills Eye Hospital, Philadelphia",
  },
  {
    year: "2020",
    title: "Founded the private practice",
    org: `${site.clinic.name} — single-consultant, unhurried, appointment-only`,
  },
];

const credentials = [
  "FEBO — Fellow of the European Board of Ophthalmology",
  "Member, European Society of Cataract & Refractive Surgeons",
  "Member, American Academy of Ophthalmology",
  "Certified surgeon — Alcon Centurion & Zeiss VisuMax platforms",
  "Published in Journal of Cataract & Refractive Surgery",
  "Advanced certification in OCT and visual field interpretation",
];

const principles = [
  {
    title: "One surgeon, start to finish",
    body: "The doctor who examines you performs your surgery and sees you at every follow-up. No handovers, no rotating registrars.",
  },
  {
    title: "Forty-minute consultations",
    body: "Long enough to examine properly, explain the imaging, and answer every question without anyone glancing at a clock.",
  },
  {
    title: "Honest recommendations",
    body: "A meaningful share of patients are told they do not need surgery yet. That advice is worth as much as the operation.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-28 py-24 md:py-32">
      <Glow className="top-20 -left-40 size-[32rem]" />

      <div className="container-page relative">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          {/* portrait column */}
          <div className="relative">
            <Reveal>
              <div className="relative">
                {/* gold frame offset */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[var(--radius-xl3)] border border-gold/30"
                />
                <div className="relative overflow-hidden rounded-[var(--radius-xl3)] bg-beige shadow-[var(--shadow-lift)]">
                  <Image
                    src={site.doctor.photo}
                    alt={`${site.doctor.name}, ${site.doctor.title}`}
                    width={640}
                    height={800}
                    priority={false}
                    sizes="(max-width: 1024px) 92vw, 42vw"
                    className="h-auto w-full object-cover"
                  />
                  {/* name plate — fixed light-on-dark so it stays legible in
                      both themes, whatever image sits behind it */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14120d]/85 via-[#14120d]/55 to-transparent px-6 pt-16 pb-6">
                    <p className="font-display text-[1.45rem] leading-tight text-[#faf8f3]">
                      {site.doctor.name}
                    </p>
                    <p className="mt-1.5 text-[0.79rem] tracking-wide text-[#e2d9c6]">
                      {site.doctor.credentials} · {site.doctor.title}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Card className="px-5 py-5" interactive={false}>
                  <IconAward className="size-5 text-gold" />
                  <p className="mt-3 font-display text-3xl leading-none">
                    {site.stats[0].value}+
                  </p>
                  <p className="mt-1.5 text-[0.78rem] text-ink-muted">
                    Years in practice
                  </p>
                </Card>
                <Card className="px-5 py-5" interactive={false}>
                  <IconSparkle className="size-5 text-gold" />
                  <p className="mt-3 font-display text-3xl leading-none">
                    {site.stats[2].value.toLocaleString("en-US")}+
                  </p>
                  <p className="mt-1.5 text-[0.78rem] text-ink-muted">
                    Surgeries performed
                  </p>
                </Card>
              </div>
            </Reveal>
          </div>

          {/* copy column */}
          <div>
            <Reveal>
              <Eyebrow>About the doctor</Eyebrow>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-balance">
                Eighteen years spent on a single question:
                <span className="text-gradient-gold"> how well can this eye see?</span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-7 flex flex-col gap-5 text-[1.01rem] leading-[1.78] text-ink-soft text-pretty">
                <p>
                  {site.doctor.name} trained at Moorfields Eye Hospital in London
                  and completed a surgical fellowship at Wills Eye Hospital in
                  Philadelphia — two of the institutions that shaped modern
                  anterior segment surgery. Her doctoral research on corneal
                  biomechanics still informs how she screens every refractive
                  candidate today.
                </p>
                <p>
                  She opened this practice in 2020 for a specific reason. In
                  large hospital systems the surgeon who counsels a patient is
                  rarely the one who operates, and almost never the one who
                  follows them up. Here that chain is unbroken, and the schedule
                  is built around forty-minute appointments rather than
                  throughput.
                </p>
                <p>
                  Her clinical interests are cataract surgery with premium
                  intraocular lenses, laser vision correction, and the long-term
                  medical and surgical management of glaucoma — the conditions
                  where careful decision-making matters more than speed.
                </p>
              </div>
            </Reveal>

            {/* principles */}
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={220 + i * 90}>
                  <div className="h-full rounded-2xl border border-line bg-beige/45 p-5">
                    <p className="font-display text-[1.05rem] leading-snug">
                      {p.title}
                    </p>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-muted text-pretty">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* timeline */}
            <Reveal delay={200}>
              <h3 className="mt-14 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
                Training & experience
              </h3>
            </Reveal>
            <ol className="mt-6 border-l border-line pl-6">
              {timeline.map((t, i) => (
                <Reveal key={t.year} delay={80 + i * 70} as="li">
                  <div className="relative pb-7 last:pb-0">
                    <span className="absolute top-1.5 -left-[1.905rem] size-2.5 rounded-full border-2 border-bg bg-gold" />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-lg text-gold-deep dark:text-gold">
                        {t.year}
                      </span>
                      <span className="font-medium">{t.title}</span>
                    </div>
                    <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-muted text-pretty">
                      {t.org}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>

            {/* credentials */}
            <Reveal delay={160}>
              <h3 className="mt-12 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
                Certificates & memberships
              </h3>
            </Reveal>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {credentials.map((c, i) => (
                <Reveal key={c} delay={60 + i * 55} as="li">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-[1.15rem] shrink-0 place-items-center rounded-full bg-gold/15 text-gold-deep dark:text-gold">
                      <IconCheck className="size-3" strokeWidth={2.4} />
                    </span>
                    <span className="text-[0.875rem] leading-relaxed text-ink-soft text-pretty">
                      {c}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
