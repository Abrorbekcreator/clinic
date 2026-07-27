import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Card, SectionHeading, Glow } from "@/components/ui/Primitives";
import {
  IconArrowRight,
  IconCataract,
  IconChild,
  IconEmergency,
  IconExam,
  IconGlaucoma,
  IconLaser,
  IconLens,
  IconRetina,
} from "@/components/ui/Icons";

const services = [
  {
    Icon: IconExam,
    title: "Complete eye examination",
    body: "A full 40-minute assessment: refraction, slit-lamp biomicroscopy, tonometry, dilated fundus review and OCT imaging of the optic nerve and macula.",
    meta: "40 min · from $180",
    featured: true,
  },
  {
    Icon: IconCataract,
    title: "Cataract treatment",
    body: "Micro-incision phacoemulsification under topical anaesthetic, with monofocal, toric or extended-depth-of-focus intraocular lenses selected to your visual life.",
    meta: "Day surgery · 20 min",
    featured: true,
  },
  {
    Icon: IconGlaucoma,
    title: "Glaucoma treatment",
    body: "Early detection through OCT nerve-fibre analysis and visual fields, then medical therapy, selective laser trabeculoplasty or MIGS surgery as the pressure demands.",
    meta: "Lifelong monitoring",
  },
  {
    Icon: IconLaser,
    title: "Laser vision correction",
    body: "LASIK, PRK and SMILE performed on a Zeiss VisuMax platform, preceded by corneal topography and tomography that rule out anyone unsuited to treatment.",
    meta: "Both eyes · one session",
  },
  {
    Icon: IconChild,
    title: "Children's eye care",
    body: "Amblyopia and squint management, myopia control with low-dose atropine and specialised lenses, and screening timed to the developmental window that closes at eight.",
    meta: "From 6 months old",
  },
  {
    Icon: IconRetina,
    title: "Retina examination",
    body: "Wide-field imaging and OCT for diabetic retinopathy, macular degeneration, retinal tears and detachment risk — with same-week referral where surgery is needed.",
    meta: "Dilated · 60 min",
  },
  {
    Icon: IconLens,
    title: "Contact lenses",
    body: "Precision fitting including toric, multifocal and rigid gas-permeable lenses, plus scleral lenses for keratoconus and irregular corneas.",
    meta: "Fitting + 2 reviews",
  },
  {
    Icon: IconEmergency,
    title: "Emergency eye care",
    body: "Same-day slots held every weekday for sudden vision loss, flashes and floaters, foreign bodies, chemical injury, acute pain or a red painful eye.",
    meta: "Same-day access",
    urgent: true,
  },
];

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-28 py-24 md:py-32">
      <Glow className="top-10 right-0 size-[30rem]" from="rgba(213,199,170,0.4)" />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Comprehensive care for
              <span className="text-gradient-gold"> every stage of sight</span>
            </>
          }
          lead="From a child's first examination to complex surgery in later life — delivered in one practice, by one surgeon, on equipment normally found in academic centres."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 70}
              className={s.featured ? "lg:col-span-1" : undefined}
            >
              <Card className="group flex h-full flex-col p-7">
                {/* hover wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/[0.09] to-transparent opacity-0 transition-opacity duration-600 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span
                    className={`grid size-13 place-items-center rounded-2xl transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-110 ${
                      s.urgent
                        ? "bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d]"
                        : "border border-gold/25 bg-gold/[0.08] text-gold-deep dark:text-gold"
                    }`}
                  >
                    <s.Icon className="size-6" />
                  </span>
                  {s.urgent ? (
                    <span className="rounded-full border border-gold/35 bg-gold/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-deep dark:text-gold">
                      Urgent
                    </span>
                  ) : null}
                </div>

                <h3 className="relative mt-6 font-display text-[1.4rem] leading-snug tracking-[-0.01em]">
                  {s.title}
                </h3>
                <p className="relative mt-3 flex-1 text-[0.9rem] leading-relaxed text-ink-soft text-pretty">
                  {s.body}
                </p>

                <div className="relative mt-6 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-[0.78rem] tracking-wide text-ink-muted">
                    {s.meta}
                  </span>
                  <span className="grid size-8 place-items-center rounded-full border border-line-strong text-ink-muted transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:border-gold/50 group-hover:bg-gold/10 group-hover:text-gold">
                    <IconArrowRight className="size-3.5" />
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}

          {/* CTA tile */}
          <Reveal delay={services.length * 70}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-xl2)] bg-gradient-to-br from-[#211d15] to-[#100e0a] p-7 text-[#f4f0e8] shadow-[var(--shadow-lift)] dark:from-[#1d1a12] dark:to-[#0b0a07]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-12 size-56 rounded-full blur-[60px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(200,169,106,0.5), transparent 68%)",
                }}
              />
              <div className="relative">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  Not sure what you need?
                </p>
                <h3 className="mt-5 font-display text-[1.65rem] leading-snug text-balance">
                  Start with a complete examination.
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-[#cdc5b7] text-pretty">
                  Everything else follows from an accurate diagnosis. Book the
                  full assessment and we will tell you honestly whether anything
                  further is required.
                </p>
              </div>
              <ButtonLink href="#booking" className="relative mt-8 w-full" size="lg">
                Book Appointment
                <IconArrowRight className="size-[1.05rem] transition-transform duration-500 group-hover:translate-x-1" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
