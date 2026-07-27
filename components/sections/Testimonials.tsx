import { Reveal } from "@/components/ui/Reveal";
import { Card, SectionHeading, Glow } from "@/components/ui/Primitives";
import { IconQuote, IconStar, IconCheck } from "@/components/ui/Icons";

type Review = {
  name: string;
  initials: string;
  detail: string;
  treatment: string;
  quote: string;
  tint: string;
};

const featured: Review = {
  name: "Margaret Hollis",
  initials: "MH",
  detail: "Retired teacher · 71",
  treatment: "Bilateral cataract surgery",
  tint: "#C8A96A",
  quote:
    "I had stopped driving after dark and had quietly given up reading, which I had done every evening of my adult life. Dr. Novak took the imaging apart with me on the screen until I actually understood what was happening inside my own eye. The surgery took twenty minutes. The following morning I read the newspaper without glasses for the first time since I was forty. I cried, and then I telephoned my sister and made her book an appointment too.",
};

const reviews: Review[] = [
  {
    name: "Daniel Reyes",
    initials: "DR",
    detail: "Architect · 34",
    treatment: "SMILE laser correction",
    tint: "#B49A78",
    quote:
      "I was told by two other clinics that I was a straightforward LASIK candidate. Dr. Novak looked at my corneal tomography and said she would not do it — my corneas were too thin and the risk was not worth it. She offered SMILE instead. Being told no by a surgeon who could have simply taken my money told me everything.",
  },
  {
    name: "Aisha Karimova",
    initials: "AK",
    detail: "Mother of two",
    treatment: "Children's myopia control",
    tint: "#D8C7A4",
    quote:
      "My daughter's prescription had been climbing every single year and nobody had explained why it mattered. Dr. Novak spent forty minutes with an eight-year-old — with her, not with me — and started atropine treatment. Two years on, the progression has almost stopped.",
  },
  {
    name: "Thomas Berger",
    initials: "TB",
    detail: "Engineer · 58",
    treatment: "Glaucoma management",
    tint: "#A98F63",
    quote:
      "Glaucoma was picked up on a routine examination I nearly cancelled. No symptoms whatsoever. Four years of drops and laser later my fields are unchanged, and I know exactly where I stand because she shows me the OCT trend at every visit.",
  },
  {
    name: "Sofia Lindqvist",
    initials: "SL",
    detail: "Software lead · 41",
    treatment: "Dry eye disease",
    tint: "#C4B392",
    quote:
      "Three years of burning eyes and a drawer full of drops that did nothing. It turned out to be a meibomian gland problem, not a tear-volume problem. Six weeks of the right treatment and I can work a full day again.",
  },
  {
    name: "James Okonkwo",
    initials: "JO",
    detail: "Chef · 46",
    treatment: "Emergency — retinal tear",
    tint: "#CFAF74",
    quote:
      "Flashes and a curtain of floaters on a Saturday morning. I sent a message and was seen the same afternoon. Retinal tear, lasered within the hour. She was completely calm and completely direct about what would have happened had I waited until Monday.",
  },
  {
    name: "Elena Petrova",
    initials: "EP",
    detail: "Pianist · 63",
    treatment: "Multifocal lens exchange",
    tint: "#BDA37A",
    quote:
      "As a musician I need to read sheet music at arm's length and see a conductor across a hall. She chose the lenses around that specific problem rather than the standard option. I have not worn glasses to perform since.",
  },
];

function Stars({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 text-gold ${className}`} aria-label="Rated 5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <IconStar key={i} className="size-[0.95rem]" />
      ))}
    </div>
  );
}

function Avatar({ review, size = "size-11" }: { review: Review; size?: string }) {
  return (
    <span
      className={`grid ${size} shrink-0 place-items-center rounded-full text-[0.8rem] font-medium text-[#241f14]`}
      style={{ background: review.tint }}
      aria-hidden="true"
    >
      {review.initials}
    </span>
  );
}

export function Testimonials() {
  return (
    <section id="reviews" className="relative scroll-mt-28 py-24 md:py-32">
      <Glow className="-top-10 -right-32 size-[34rem]" />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Patient reviews"
          title={
            <>
              Eight hundred and sixty reviews.
              <span className="text-gradient-gold"> None of them edited.</span>
            </>
          }
          lead="Collected through independent verification after treatment. Every patient below consented to being quoted."
        />

        {/* featured */}
        <Reveal delay={100}>
          <figure className="glass relative mt-14 overflow-hidden rounded-[var(--radius-xl3)] p-8 shadow-[var(--shadow-lift)] md:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-16 size-72 rounded-full blur-[70px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(200,169,106,0.32), transparent 70%)",
              }}
            />
            <IconQuote className="relative size-10 text-gold/40" />
            <blockquote className="relative mt-6 font-display text-[clamp(1.3rem,2.6vw,1.85rem)] leading-[1.5] tracking-[-0.01em] text-balance">
              “{featured.quote}”
            </blockquote>
            <figcaption className="relative mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7">
              <div className="flex items-center gap-4">
                <Avatar review={featured} size="size-14" />
                <div>
                  <p className="font-medium">{featured.name}</p>
                  <p className="mt-0.5 text-[0.82rem] text-ink-muted">
                    {featured.detail} · {featured.treatment}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Stars />
                <span className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/[0.08] px-3 py-1.5 text-[0.72rem] tracking-wide text-gold-deep dark:text-gold">
                  <IconCheck className="size-3" strokeWidth={2.6} />
                  Verified patient
                </span>
              </div>
            </figcaption>
          </figure>
        </Reveal>

        {/* grid */}
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <Card className="group flex h-full flex-col p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 transition-opacity duration-600 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between gap-3">
                  <Stars />
                  <IconQuote className="size-5 text-gold/25 transition-colors duration-500 group-hover:text-gold/50" />
                </div>
                <blockquote className="mt-5 flex-1 text-[0.92rem] leading-[1.72] text-ink-soft text-pretty">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line pt-5">
                  <Avatar review={r} />
                  <div className="min-w-0">
                    <p className="truncate text-[0.9rem] font-medium">{r.name}</p>
                    <p className="mt-0.5 truncate text-[0.76rem] text-ink-muted">
                      {r.treatment}
                    </p>
                  </div>
                </figcaption>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
