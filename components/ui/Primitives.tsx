import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Reveal } from "./Reveal";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------ eyebrow tag */

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-gold/[0.07] px-4 py-1.5",
        "text-[11px] font-medium uppercase tracking-[0.22em] text-gold-deep dark:text-gold",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-gold" />
      {children}
    </span>
  );
}

/* ------------------------------------------------------- section heading */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-5",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="font-display text-[clamp(2.1rem,5vw,3.4rem)] leading-[1.08] tracking-[-0.015em] text-balance">
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={170}>
          <p className="max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft text-pretty">
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ button */

const buttonBase =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full " +
  "whitespace-nowrap text-[0.94rem] font-medium tracking-[-0.01em] transition-all duration-500 " +
  "[transition-timing-function:var(--ease-out-expo)] disabled:pointer-events-none disabled:opacity-55";

const variants = {
  primary:
    "shine bg-gradient-to-r from-gold-deep via-gold to-gold-bright text-[#17140d] " +
    "shadow-[var(--shadow-gold)] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-18px_rgb(200_169_106/0.7)]",
  secondary:
    "glass text-ink shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[var(--shadow-lift)]",
  ghost:
    "border border-line-strong text-ink hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/[0.06]",
} as const;

const sizes = {
  md: "h-11 px-6",
  lg: "h-[3.35rem] px-8 text-[0.98rem]",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = cn(buttonBase, variants[variant], sizes[size], className);
  const isInternal = href.startsWith("/") && !href.startsWith("//");

  if (isInternal) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(buttonBase, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}

/* -------------------------------------------------------------- surfaces */

export function Card({
  children,
  className,
  interactive = true,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-xl2)] border border-line",
        "bg-surface/70 shadow-[var(--shadow-soft)] backdrop-blur-xl",
        interactive &&
          "transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] " +
            "hover:-translate-y-1.5 hover:border-gold/35 hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Thin gold rule used between major sections. */
export function Divider({ className }: { className?: string }) {
  return <div className={cn("hairline h-px w-full", className)} aria-hidden="true" />;
}

/* ------------------------------------------------------- decorative glow */

export function Glow({
  className,
  from = "rgba(200,169,106,0.28)",
}: {
  className?: string;
  from?: string;
}) {
  /* The wrapper spans the section and clips, so a glow that reaches past the
     edge never widens the document — which would otherwise cause sideways
     scrolling on narrow screens. It is a sibling of the content rather than an
     ancestor, so `position: sticky` inside sections keeps working. */
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className={cn("absolute rounded-full blur-[90px]", className)}
        style={{ background: `radial-gradient(circle, ${from} 0%, transparent 68%)` }}
      />
    </div>
  );
}
