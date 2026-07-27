"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/components/ui/Primitives";
import {
  IconCalendar,
  IconClose,
  IconMessage,
  IconTelegram,
  IconWhatsApp,
} from "@/components/ui/Icons";

const channels = [
  {
    label: "Telegram",
    href: site.contact.telegramHref,
    Icon: IconTelegram,
    className: "bg-[#2AABEE] text-white",
  },
  {
    label: "WhatsApp",
    href: site.contact.whatsappHref,
    Icon: IconWhatsApp,
    className: "bg-[#25D366] text-white",
  },
  {
    label: "Book online",
    href: "/#booking",
    Icon: IconCalendar,
    className: "bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d]",
  },
];

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 no-print sm:right-6 sm:bottom-6",
        "transition-all duration-700 [transition-timing-function:var(--ease-out-expo)]",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <ul className="flex flex-col items-end gap-2.5">
        {channels.map((c, i) => (
          <li key={c.label}>
            <a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              onClick={() => setOpen(false)}
              style={{
                transitionDelay: open
                  ? `${(channels.length - 1 - i) * 55}ms`
                  : `${i * 40}ms`,
              }}
              className={cn(
                "group flex items-center gap-3 transition-all duration-500",
                "[transition-timing-function:var(--ease-out-expo)]",
                open
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none translate-y-4 scale-90 opacity-0",
              )}
            >
              <span className="glass rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap text-ink shadow-[var(--shadow-soft)]">
                {c.label}
              </span>
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-full shadow-[var(--shadow-lift)]",
                  "transition-transform duration-400 group-hover:scale-110",
                  c.className,
                )}
              >
                <c.Icon className="size-[1.35rem]" />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Open contact options"}
        className="relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d] shadow-[0_18px_44px_-16px_rgb(200_169_106/0.85)] transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] hover:scale-105"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-0 rounded-full bg-gold"
          />
        )}
        <IconMessage
          className={cn(
            "absolute size-6 transition-all duration-500",
            open ? "scale-50 rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100",
          )}
        />
        <IconClose
          className={cn(
            "absolute size-6 transition-all duration-500",
            open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-45 opacity-0",
          )}
        />
      </button>
    </div>
  );
}
