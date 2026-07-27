import type { SVGProps } from "react";

/**
 * Hand-tuned 24px line icon set (1.5 stroke), so the site ships zero icon
 * dependencies and every glyph shares the same optical weight.
 */

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      width={24}
      height={24}
      {...props}
    >
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------- brand */

export const EyeMark = (props: IconProps) => (
  <Base {...props}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3.4" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </Base>
);

/* -------------------------------------------------------------- services */

export const IconExam = (props: IconProps) => (
  <Base {...props}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.5v1.4M12 20.1v1.4M4.2 4.2l1 1M18.8 18.8l1 1" />
  </Base>
);

export const IconCataract = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5a8.5 8.5 0 0 1 0 17" opacity={0.9} />
    <path d="M8.6 9.4c1.6-1.2 3.4-1.4 5-.6M8.2 13c1.9-1 3.9-.9 5.6.4" opacity={0.75} />
  </Base>
);

export const IconGlaucoma = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 2.8s5.6 5.7 5.6 9.5a5.6 5.6 0 1 1-11.2 0C6.4 8.5 12 2.8 12 2.8Z" />
    <path d="M9.6 12.6a2.5 2.5 0 0 0 2.5 2.4" opacity={0.7} />
    <path d="M19.5 5.5 21 4M20.6 9h1.6" opacity={0.6} />
  </Base>
);

export const IconLaser = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 2v5.5" />
    <path d="m6.6 4.6 2.4 3.1M17.4 4.6l-2.4 3.1" opacity={0.7} />
    <path d="M12 10.5a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4Z" />
    <circle cx="12" cy="15.7" r="1.8" />
  </Base>
);

export const IconChild = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="8.4" r="4.1" />
    <path d="M10.5 8.2h.01M13.5 8.2h.01" strokeWidth={2} />
    <path d="M10.6 10.3c.9.7 1.9.7 2.8 0" />
    <path d="M4.6 21c.7-3.7 3.7-6.1 7.4-6.1s6.7 2.4 7.4 6.1" />
  </Base>
);

export const IconRetina = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2.4" />
    <path d="M12 3.2c-1.4 3-1.6 6-.6 8.6M20.6 13.4c-3-.9-6-.4-8.3 1.2M5.2 17.6c2.2-2.2 3.9-4.5 4.8-6.8" opacity={0.8} />
  </Base>
);

export const IconLens = (props: IconProps) => (
  <Base {...props}>
    <path d="M3.4 11.2c2.4-4.4 6-6.6 10.8-6.6 3.5 0 6.4 1.6 6.4 4.5 0 5.2-4.6 10.3-9.7 10.3-4.6 0-7.5-3.6-7.5-8.2Z" />
    <path d="M7.4 10.2c1.5-2.2 3.6-3.4 6.2-3.6" opacity={0.7} />
  </Base>
);

export const IconEmergency = (props: IconProps) => (
  <Base {...props}>
    <path d="M11 2.6 3.4 13.3h6.2L9 21.4l7.7-10.7h-6.2L11 2.6Z" />
    <path d="M18.4 15.4h3.2M20 13.8v3.2" opacity={0.7} />
  </Base>
);

/* ----------------------------------------------------------------- trust */

export const IconAward = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="9" r="5.6" />
    <path d="m8.4 13.7-1.2 7 4.8-2.6 4.8 2.6-1.2-7" />
    <path d="m12 6.4 1 2 2.2.3-1.6 1.6.4 2.2-2-1.1-2 1.1.4-2.2L8.8 8.7l2.2-.3 1-2Z" opacity={0.7} />
  </Base>
);

export const IconMicroscope = (props: IconProps) => (
  <Base {...props}>
    <path d="M8.5 20.5h11" />
    <path d="M11 20.5a6.5 6.5 0 0 0 5.6-9.8" />
    <path d="m9.8 4.3 3.4 5.9-3.1 1.8-3.4-5.9 3.1-1.8Z" />
    <path d="m8 11.5 3.5-2M6 20.5h1.5" />
  </Base>
);

export const IconHeartPulse = (props: IconProps) => (
  <Base {...props}>
    <path d="M20.3 6.6a4.7 4.7 0 0 0-8.3-1.5 4.7 4.7 0 0 0-8.3 3c0 5.4 8.3 10.4 8.3 10.4s3.9-2.3 6.4-5.6" />
    <path d="M13 11.5h2.4l1.3-2.4 1.6 4 1-1.6h2.4" />
  </Base>
);

export const IconUserCheck = (props: IconProps) => (
  <Base {...props}>
    <circle cx="9.5" cy="8" r="3.8" />
    <path d="M2.8 20.4c.6-3.5 3.3-5.8 6.7-5.8 1.3 0 2.5.3 3.5.9" />
    <path d="m15 17.6 2 2 4.2-4.4" />
  </Base>
);

export const IconShield = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 2.7 4.6 5.6v5.9c0 4.4 3 8.4 7.4 9.8 4.4-1.4 7.4-5.4 7.4-9.8V5.6L12 2.7Z" />
    <path d="m9.2 11.9 2 2 3.6-3.9" />
  </Base>
);

export const IconSparkle = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 3.2 13.7 9l5.8 1.7-5.8 1.7L12 18.2 10.3 12.4 4.5 10.7 10.3 9 12 3.2Z" />
    <path d="M18.6 3.4 19.3 5.4l2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" opacity={0.65} />
  </Base>
);

/* --------------------------------------------------------------- contact */

export const IconPhone = (props: IconProps) => (
  <Base {...props}>
    <path d="M21 16.9v2.6a1.8 1.8 0 0 1-2 1.8 17.6 17.6 0 0 1-7.7-2.7 17.3 17.3 0 0 1-5.3-5.3A17.6 17.6 0 0 1 3.3 5.5a1.8 1.8 0 0 1 1.8-2h2.6a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.7.7 2.5a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14 14 0 0 0 5.3 5.3l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.6 2.5.7A1.8 1.8 0 0 1 21 16.9Z" />
  </Base>
);

export const IconMail = (props: IconProps) => (
  <Base {...props}>
    <rect x="2.8" y="4.8" width="18.4" height="14.4" rx="2.6" />
    <path d="m3.4 7.4 7.5 5.2c.7.5 1.6.5 2.2 0l7.5-5.2" />
  </Base>
);

export const IconMapPin = (props: IconProps) => (
  <Base {...props}>
    <path d="M20 10.4c0 5.6-8 12-8 12s-8-6.4-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10.2" r="3" />
  </Base>
);

export const IconClock = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 6.9V12l3.4 2" />
  </Base>
);

export const IconCalendar = (props: IconProps) => (
  <Base {...props}>
    <rect x="3.2" y="4.8" width="17.6" height="16" rx="2.6" />
    <path d="M3.2 9.6h17.6M8.4 2.8v4M15.6 2.8v4" />
  </Base>
);

export const IconMessage = (props: IconProps) => (
  <Base {...props}>
    <path d="M20.8 11.6a7.9 7.9 0 0 1-8.5 7.9c-.8 0-1.6-.1-2.3-.4L4.2 21l1.4-5c-.5-1-.8-2.2-.8-3.4a7.9 7.9 0 0 1 8-7.9 7.9 7.9 0 0 1 8 7.9Z" />
  </Base>
);

export const IconUser = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.4 20.6c.8-3.7 3.8-6.1 7.6-6.1s6.8 2.4 7.6 6.1" />
  </Base>
);

/* ---------------------------------------------------------------- social */

export const IconTelegram = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    width={24}
    height={24}
    {...props}
  >
    <path d="M21.6 4.3 18.7 19c-.2 1-.8 1.2-1.6.8l-4.4-3.3-2.1 2c-.24.24-.43.44-.88.44l.31-4.5 8.1-7.3c.35-.31-.08-.49-.55-.18L7.6 12.2 3.3 10.8c-.94-.3-.95-.94.2-1.39l16.8-6.5c.78-.28 1.47.18 1.3 1.39Z" />
  </svg>
);

export const IconWhatsApp = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    width={24}
    height={24}
    {...props}
  >
    <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.85c0 1.9.53 3.68 1.46 5.2L2 22l5.1-1.62a9.8 9.8 0 0 0 4.94 1.33h.01c5.43 0 9.84-4.4 9.84-9.85C21.89 6.4 17.48 2 12.04 2Zm0 18a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.03.96.98-2.95-.2-.31a8.06 8.06 0 0 1-1.24-4.31c0-4.5 3.67-8.16 8.18-8.16 2.18 0 4.23.85 5.77 2.39a8.1 8.1 0 0 1 2.4 5.77c0 4.5-3.67 8.16-8.18 8.16Zm4.49-6.11c-.25-.13-1.46-.72-1.68-.8-.23-.08-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.53.06a6.6 6.6 0 0 1-1.96-1.2 7.4 7.4 0 0 1-1.36-1.69c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.48c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" />
  </svg>
);

export const IconInstagram = (props: IconProps) => (
  <Base {...props}>
    <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.1" cy="6.9" r="1.05" fill="currentColor" stroke="none" />
  </Base>
);

/* ------------------------------------------------------------------- ui */

export const IconStar = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    width={24}
    height={24}
    {...props}
  >
    <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95L12 2.6Z" />
  </svg>
);

export const IconQuote = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    width={24}
    height={24}
    {...props}
  >
    <path d="M9.2 5.4C6 6.9 4 9.9 4 13.6c0 3 1.7 5 4.2 5 2.1 0 3.7-1.6 3.7-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8 0-1 .2.4-1.7 1.8-3.3 3.6-4.2l-2-2.2Zm9.4 0c-3.2 1.5-5.2 4.5-5.2 8.2 0 3 1.7 5 4.2 5 2.1 0 3.7-1.6 3.7-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8 0-1 .2.4-1.7 1.8-3.3 3.6-4.2l-2-2.2Z" />
  </svg>
);

export const IconCheck = (props: IconProps) => (
  <Base {...props}>
    <path d="m4.5 12.4 5 5L19.5 6.8" />
  </Base>
);

export const IconChevronDown = (props: IconProps) => (
  <Base {...props}>
    <path d="m6 9.5 6 6 6-6" />
  </Base>
);

export const IconChevronLeft = (props: IconProps) => (
  <Base {...props}>
    <path d="m14.5 6-6 6 6 6" />
  </Base>
);

export const IconChevronRight = (props: IconProps) => (
  <Base {...props}>
    <path d="m9.5 6 6 6-6 6" />
  </Base>
);

export const IconArrowRight = (props: IconProps) => (
  <Base {...props}>
    <path d="M4.5 12h15M13.2 5.5 19.7 12l-6.5 6.5" />
  </Base>
);

export const IconArrowUpRight = (props: IconProps) => (
  <Base {...props}>
    <path d="M7 17 17 7M8.4 7H17v8.6" />
  </Base>
);

export const IconMenu = (props: IconProps) => (
  <Base {...props}>
    <path d="M3.8 7.5h16.4M3.8 12h16.4M3.8 16.5h16.4" />
  </Base>
);

export const IconClose = (props: IconProps) => (
  <Base {...props}>
    <path d="m6.2 6.2 11.6 11.6M17.8 6.2 6.2 17.8" />
  </Base>
);

export const IconSun = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.4v2.2M12 19.4v2.2M4.2 12H2M22 12h-2.2M5.6 5.6 4.1 4.1M19.9 19.9l-1.5-1.5M18.4 5.6l1.5-1.5M4.1 19.9l1.5-1.5" />
  </Base>
);

export const IconMoon = (props: IconProps) => (
  <Base {...props}>
    <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7Z" />
  </Base>
);

export const IconPlus = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 5.5v13M5.5 12h13" />
  </Base>
);
