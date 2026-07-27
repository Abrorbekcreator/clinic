import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Card, SectionHeading, Glow } from "@/components/ui/Primitives";
import {
  IconArrowUpRight,
  IconClock,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
  IconTelegram,
  IconWhatsApp,
} from "@/components/ui/Icons";

const channels = [
  {
    Icon: IconPhone,
    label: "Telephone",
    value: site.contact.phone,
    href: site.contact.phoneHref,
    note: "Fastest for urgent problems",
  },
  {
    Icon: IconTelegram,
    label: "Telegram",
    value: `@${site.contact.telegram}`,
    href: site.contact.telegramHref,
    note: "Questions answered same day",
    external: true,
  },
  {
    Icon: IconWhatsApp,
    label: "WhatsApp",
    value: site.contact.phone,
    href: site.contact.whatsappHref,
    note: "Send photos of a red or injured eye",
    external: true,
  },
  {
    Icon: IconInstagram,
    label: "Instagram",
    value: `@${site.contact.instagram}`,
    href: site.contact.instagramHref,
    note: "Clinic updates and eye-health tips",
    external: true,
  },
  {
    Icon: IconMail,
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    note: "Referrals, insurance and records",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-28 py-24 md:py-32">
      <Glow className="-top-10 left-1/3 size-[32rem]" from="rgba(213,199,170,0.42)" />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Contact & location"
          title={
            <>
              Come and see us in
              <span className="text-gradient-gold"> the Financial District.</span>
            </>
          }
          lead="Two minutes from Montgomery Street station, with underground parking in the building. Step-free access throughout."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* map */}
          <Reveal className="lg:col-span-7">
            <Card interactive={false} className="h-full overflow-hidden p-0">
              <div className="relative aspect-[16/11] w-full sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[30rem]">
                <iframe
                  title={`Map showing ${site.clinic.name}`}
                  src={site.contact.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 size-full grayscale-[0.35] contrast-[1.05] transition-all duration-700 hover:grayscale-0 dark:opacity-85 dark:invert-[0.9] dark:hue-rotate-180"
                />
                {/* address card floating over the map */}
                <div className="glass pointer-events-none absolute inset-x-4 bottom-4 rounded-2xl p-5 shadow-[var(--shadow-lift)] sm:inset-x-5 sm:bottom-5 sm:max-w-sm">
                  <div className="flex items-start gap-3">
                    <IconMapPin className="mt-0.5 size-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-display text-lg leading-tight">
                        {site.clinic.name}
                      </p>
                      <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink-soft">
                        {site.contact.address.full}
                      </p>
                      <a
                        href={site.contact.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pointer-events-auto mt-3 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-gold-deep transition-colors hover:text-gold dark:text-gold"
                      >
                        Open in Google Maps
                        <IconArrowUpRight className="size-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* channels + hours */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((c, i) => (
                <Reveal key={c.label} delay={i * 70}>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-[var(--radius-xl2)] border border-line bg-surface/60 px-5 py-4 transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1 hover:border-gold/35 hover:shadow-[var(--shadow-soft)]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/25 bg-gold/[0.08] text-gold-deep transition-transform duration-500 group-hover:scale-110 dark:text-gold">
                      <c.Icon className="size-[1.15rem]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.72rem] tracking-wide text-ink-muted uppercase">
                        {c.label}
                      </p>
                      <p className="mt-0.5 truncate text-[0.94rem] font-medium">
                        {c.value}
                      </p>
                      <p className="mt-0.5 truncate text-[0.76rem] text-ink-muted">
                        {c.note}
                      </p>
                    </div>
                    <IconArrowUpRight className="size-4 shrink-0 text-ink-muted opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold group-hover:opacity-100" />
                  </a>
                </Reveal>
              ))}
            </div>

            {/* opening hours */}
            <Reveal delay={360}>
              <Card interactive={false} className="p-6">
                <div className="flex items-center gap-3">
                  <IconClock className="size-5 text-gold" />
                  <h3 className="font-display text-lg">Opening hours</h3>
                </div>
                <dl className="mt-5 flex flex-col divide-y divide-[var(--line)]">
                  {site.hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                    >
                      <dt className="text-[0.9rem] text-ink-soft">{h.day}</dt>
                      <dd className="text-[0.9rem] font-medium tabular-nums">
                        {h.time}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 rounded-2xl border border-gold/25 bg-gold/[0.07] px-4 py-3 text-[0.8rem] leading-relaxed text-ink-soft text-pretty">
                  Emergency slots are held every weekday. For sudden vision loss
                  or eye injury, telephone the clinic rather than using the
                  booking form.
                </p>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
