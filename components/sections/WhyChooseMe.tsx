import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { SectionHeading, Glow, Card } from "@/components/ui/Primitives";
import {
  IconAward,
  IconHeartPulse,
  IconMicroscope,
  IconUserCheck,
} from "@/components/ui/Icons";

const pillars = [
  {
    Icon: IconAward,
    title: "Eighteen years at the table",
    body: "More than four thousand procedures performed personally. Experience shows up in the cases that do not go to plan — the dense cataract, the weak zonule, the eye that needs a different approach halfway through.",
    points: ["Moorfields-trained", "Wills Eye fellowship", "4,200+ surgeries"],
  },
  {
    Icon: IconMicroscope,
    title: "Diagnostics you can see",
    body: "Zeiss OCT, wide-field retinal imaging, corneal tomography and automated perimetry — in-house, on the day. Your scans go up on the screen and we read them together.",
    points: ["Zeiss OCT & VisuMax", "Alcon Centurion", "Same-visit imaging"],
  },
  {
    Icon: IconHeartPulse,
    title: "Twelve thousand patients",
    body: "A practice that has grown almost entirely by referral from the people already treated here. The reviews are unedited and the outcomes are audited annually.",
    points: ["4.9 / 5 average", "860+ verified reviews", "99% would return"],
  },
  {
    Icon: IconUserCheck,
    title: "An appointment, not a queue",
    body: "Forty minutes per consultation, one surgeon throughout, and a direct line for questions after surgery. Nobody is moved along before their questions are finished.",
    points: ["40-minute slots", "Direct aftercare line", "No handovers"],
  },
];

export function WhyChooseMe() {
  return (
    <section id="why" className="relative scroll-mt-28 overflow-hidden py-24 md:py-32">
      {/* beige band */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-beige/55"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)",
        }}
      />
      <Glow className="top-1/3 left-1/2 size-[42rem] -translate-x-1/2" />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Why choose me"
          title={
            <>
              The difference is not the equipment.
              <span className="text-gradient-gold"> It is the attention.</span>
            </>
          }
          lead="Any good clinic can buy a scanner. What is harder to buy is a surgeon who has time to read it with you, and who will still be the person you see in six months."
        />

        {/* stat strip */}
        <Reveal delay={120}>
          <div className="glass mt-14 grid grid-cols-2 gap-y-8 rounded-[var(--radius-xl3)] px-6 py-9 shadow-[var(--shadow-soft)] sm:px-10 lg:grid-cols-4">
            {site.stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col items-center text-center ${
                  i > 0 ? "lg:border-l lg:border-line" : ""
                } ${i === 1 ? "border-l border-line lg:border-l" : ""} ${
                  i === 3 ? "border-l border-line" : ""
                }`}
              >
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  className="font-display text-[clamp(2.3rem,5vw,3.4rem)] leading-none tracking-[-0.02em] text-gradient-gold"
                />
                <p className="mt-3 text-[0.82rem] tracking-wide text-ink-muted">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* pillars */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <Card className="group h-full p-8">
                <div className="flex items-start gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-gold/25 bg-gold/[0.08] text-gold-deep transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-110 group-hover:bg-gold/15 dark:text-gold">
                    <p.Icon className="size-[1.6rem]" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.45rem] leading-snug tracking-[-0.01em] text-balance">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft text-pretty">
                      {p.body}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.points.map((pt) => (
                        <li
                          key={pt}
                          className="rounded-full border border-line-strong px-3 py-1.5 text-[0.76rem] tracking-wide text-ink-muted transition-colors duration-400 group-hover:border-gold/35 group-hover:text-gold-deep dark:group-hover:text-gold"
                        >
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
