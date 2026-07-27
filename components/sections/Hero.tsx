import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { EyeIllustration } from "@/components/ui/EyeIllustration";
import { ButtonLink, Eyebrow, Glow } from "@/components/ui/Primitives";
import {
  IconArrowRight,
  IconAward,
  IconShield,
  IconStar,
  IconMicroscope,
} from "@/components/ui/Icons";

const trustMarks = [
  { Icon: IconAward, label: "Board certified", sub: "FEBO · ESCRS" },
  { Icon: IconMicroscope, label: "Zeiss & Alcon", sub: "Swiss-grade optics" },
  { Icon: IconShield, label: "Fully accredited", sub: "ISO 9001 clinic" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      {/* atmosphere */}
      <Glow className="-top-32 -left-24 size-[34rem]" />
      <Glow
        className="top-24 -right-32 size-[38rem]"
        from="rgba(213,199,170,0.35)"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 78% 62% at 50% 34%, #000 30%, transparent 76%)",
        }}
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* copy */}
          <div className="flex flex-col items-start">
            <div className="animate-fade-up">
              <Eyebrow>{site.doctor.specialty}</Eyebrow>
            </div>

            <h1
              className="animate-fade-up mt-7 font-display text-[clamp(2.7rem,7vw,4.75rem)] leading-[1.02] tracking-[-0.025em] text-balance"
              style={{ animationDelay: "90ms" }}
            >
              Precision eye care,
              <br />
              <span className="text-gradient-gold">delivered personally.</span>
            </h1>

            <p
              className="animate-fade-up mt-7 max-w-xl text-[1.075rem] leading-[1.75] text-ink-soft text-pretty"
              style={{ animationDelay: "180ms" }}
            >
              {site.doctor.name} has spent {site.stats[0].value} years restoring
              and protecting sight — from routine examinations to complex
              cataract and glaucoma surgery. Every patient is seen, operated on
              and followed up by the same surgeon.
            </p>

            <div
              className="animate-fade-up mt-9 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "270ms" }}
            >
              <ButtonLink href="#booking" size="lg">
                Book Appointment
                <IconArrowRight className="size-[1.05rem] transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="#services" variant="secondary" size="lg">
                Explore services
              </ButtonLink>
            </div>

            {/* social proof */}
            <div
              className="animate-fade-up mt-11 flex flex-wrap items-center gap-x-7 gap-y-5"
              style={{ animationDelay: "360ms" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {["#D8C7A4", "#C8A96A", "#B49A78", "#E0D3B6"].map((c, i) => (
                    <span
                      key={c}
                      className="grid size-9 place-items-center rounded-full border-2 border-bg text-[11px] font-medium text-[#2b2618]"
                      style={{ background: c, zIndex: 4 - i }}
                    >
                      {["AL", "MR", "SK", "JD"][i]}
                    </span>
                  ))}
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStar key={i} className="size-3.5" />
                    ))}
                  </div>
                  <p className="mt-1 text-[0.82rem] text-ink-muted">
                    4.9 average from 860+ verified reviews
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              {trustMarks.map(({ Icon, label, sub }, i) => (
                <Reveal key={label} delay={420 + i * 90} as="li">
                  <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3.5 shadow-[var(--shadow-soft)]">
                    <Icon className="size-5 shrink-0 text-gold" />
                    <div className="leading-tight">
                      <p className="text-[0.85rem] font-medium">{label}</p>
                      <p className="mt-0.5 text-[0.74rem] text-ink-muted">{sub}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* visual */}
          <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
            <div className="animate-float-slow">
              <EyeIllustration className="animate-fade-up [animation-delay:200ms]" />
            </div>

            {/* floating glass stat — top */}
            <Reveal
              delay={620}
              className="absolute -top-1 -left-2 sm:left-0 lg:-left-6"
            >
              <div className="glass rounded-2xl px-4 py-3 shadow-[var(--shadow-lift)]">
                <p className="font-display text-2xl leading-none text-gold-deep dark:text-gold">
                  20/20
                </p>
                <p className="mt-1.5 text-[0.72rem] tracking-wide text-ink-muted">
                  Post-op visual acuity
                </p>
              </div>
            </Reveal>

            {/* floating glass stat — bottom */}
            <Reveal
              delay={760}
              className="absolute right-0 bottom-4 lg:-right-4"
            >
              <div className="glass rounded-2xl px-4 py-3 shadow-[var(--shadow-lift)]">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <p className="text-[0.82rem] font-medium">
                    Accepting new patients
                  </p>
                </div>
                <p className="mt-1.5 text-[0.72rem] text-ink-muted">
                  Next available · this week
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
