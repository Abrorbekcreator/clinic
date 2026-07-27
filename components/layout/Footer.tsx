import Link from "next/link";
import { site } from "@/lib/site";
import { articles } from "@/lib/blog";
import { Divider, Glow } from "@/components/ui/Primitives";
import {
  EyeMark,
  IconArrowUpRight,
  IconClock,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
  IconTelegram,
  IconWhatsApp,
} from "@/components/ui/Icons";

const navigate = [
  { href: "/#about", label: "About the doctor" },
  { href: "/#services", label: "Services" },
  { href: "/#why", label: "Why choose me" },
  { href: "/#reviews", label: "Patient reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

const socials = [
  { href: site.contact.telegramHref, label: "Telegram", Icon: IconTelegram },
  { href: site.contact.whatsappHref, label: "WhatsApp", Icon: IconWhatsApp },
  { href: site.contact.instagramHref, label: "Instagram", Icon: IconInstagram },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-beige/40">
      <Glow className="-top-40 left-1/2 size-[36rem] -translate-x-1/2" />

      <div className="container-page relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d] shadow-[0_8px_22px_-10px_rgb(200_169_106/0.9)]">
                <EyeMark className="size-5" strokeWidth={1.6} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-[-0.01em]">
                  {site.clinic.name}
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted">
                  {site.clinic.tagline}
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-[0.94rem] leading-relaxed text-ink-soft text-pretty">
              A single-consultant practice built around unhurried appointments,
              diagnostic imaging of a standard usually reserved for research
              centres, and continuity of care from first examination through
              surgery and follow-up.
            </p>

            <ul className="mt-7 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-line-strong text-ink-soft transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1 hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                  >
                    <Icon className="size-[1.15rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigate */}
          <nav className="lg:col-span-2" aria-label="Footer">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
              Navigate
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {navigate.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[0.92rem] text-ink-soft transition-colors duration-300 hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Journal */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
              From the journal
            </h3>
            <ul className="mt-5 flex flex-col gap-3.5">
              {articles.slice(0, 4).map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/blog/${a.slug}`}
                    className="group flex items-start gap-2 text-[0.92rem] leading-snug text-ink-soft transition-colors duration-300 hover:text-gold"
                  >
                    <span className="text-pretty">{a.title}</span>
                    <IconArrowUpRight className="mt-0.5 size-3.5 shrink-0 opacity-0 transition-all duration-400 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
              Visit us
            </h3>
            <ul className="mt-5 flex flex-col gap-4 text-[0.92rem] text-ink-soft">
              <li className="flex gap-3">
                <IconMapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                <a
                  href={site.contact.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  {site.contact.address.full}
                </a>
              </li>
              <li className="flex gap-3">
                <IconPhone className="mt-0.5 size-4 shrink-0 text-gold" />
                <a
                  href={site.contact.phoneHref}
                  className="transition-colors hover:text-gold"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <IconMail className="mt-0.5 size-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <IconClock className="mt-0.5 size-4 shrink-0 text-gold" />
                <span className="flex flex-col gap-1">
                  {site.hours.map((h) => (
                    <span key={h.day}>
                      <span className="text-ink">{h.day}</span> · {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Divider className="my-12" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-[0.82rem] text-ink-muted md:flex-row md:text-left">
          <p>
            © {year} {site.clinic.legalName}. All rights reserved.
          </p>
          <p className="max-w-xl text-pretty">
            The information on this website is for general education and does not
            replace a personal medical consultation.
          </p>
        </div>
      </div>
    </footer>
  );
}
