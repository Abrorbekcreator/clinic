"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";
import { EyeMark, IconClose, IconMenu, IconPhone } from "@/components/ui/Icons";
import { ButtonLink, cn } from "@/components/ui/Primitives";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#why", label: "Why me" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#journal", label: "Journal" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

const sectionIds = links
  .filter((l) => l.href.startsWith("/#"))
  .map((l) => l.href.slice(2));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for whichever section owns the viewport centre.
  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => Boolean(n));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 no-print transition-all duration-700",
          "[transition-timing-function:var(--ease-out-expo)]",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <div className="container-page">
          <nav
            aria-label="Primary"
            className={cn(
              "flex items-center justify-between gap-4 rounded-full px-4 transition-all duration-700",
              "[transition-timing-function:var(--ease-out-expo)] sm:px-5",
              scrolled
                ? "glass h-15 py-3 shadow-[var(--shadow-soft)]"
                : "h-16 border border-transparent py-3.5",
            )}
          >
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2.5"
              onClick={() => setOpen(false)}
            >
              <span className="relative grid size-9 place-items-center rounded-full bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d] shadow-[0_6px_18px_-8px_rgb(200_169_106/0.9)]">
                <EyeMark className="size-[1.15rem]" strokeWidth={1.6} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.16rem] font-medium tracking-[-0.01em]">
                  {site.clinic.name}
                </span>
                <span className="mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink-muted">
                  {site.clinic.tagline}
                </span>
              </span>
            </Link>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {links.map((link) => {
                const id = link.href.slice(2);
                const isActive = active === id;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative rounded-full px-3.5 py-2 text-[0.875rem] whitespace-nowrap transition-colors duration-300",
                        isActive ? "text-ink" : "text-ink-soft hover:text-ink",
                      )}
                    >
                      {link.label}
                      <span
                        className={cn(
                          "absolute inset-x-3.5 -bottom-0.5 h-px origin-center bg-gold transition-transform duration-500",
                          "[transition-timing-function:var(--ease-out-expo)]",
                          isActive ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={site.contact.phoneHref}
                className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.875rem] whitespace-nowrap text-ink-soft transition-colors hover:text-gold xl:inline-flex"
              >
                <IconPhone className="size-4" />
                {site.contact.phone}
              </a>
              <ThemeToggle />
              {/* Wrapped rather than given `hidden` directly: the button's own
                  `inline-flex` would otherwise win the display conflict. */}
              <span className="hidden sm:block">
                <ButtonLink href="/#booking">Book Appointment</ButtonLink>
              </span>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-10 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:border-gold/50 hover:text-gold lg:hidden"
              >
                {open ? <IconClose className="size-5" /> : <IconMenu className="size-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 no-print lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <button
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-[#141210]/45 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "glass absolute inset-x-3 top-24 rounded-[var(--radius-xl3)] p-3 shadow-[var(--shadow-lift)]",
            "transition-all duration-600 [transition-timing-function:var(--ease-out-expo)]",
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
          )}
        >
          <ul className="flex flex-col">
            {links.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
                  className={cn(
                    "block rounded-2xl px-4 py-3.5 font-display text-lg transition-all duration-500",
                    "[transition-timing-function:var(--ease-out-expo)] hover:bg-gold/10 hover:text-gold-deep dark:hover:text-gold",
                    open ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-line pt-3">
            <ButtonLink
              href="/#booking"
              size="lg"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Book Appointment
            </ButtonLink>
            <a
              href={site.contact.phoneHref}
              className="mt-2 flex items-center justify-center gap-2 py-2 text-sm text-ink-soft"
            >
              <IconPhone className="size-4" />
              {site.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
