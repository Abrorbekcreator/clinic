"use client";

import { useEffect, useRef } from "react";

/**
 * Counts up to `value` when scrolled into view.
 *
 * The final number is rendered on the server, so it is present for crawlers and
 * for anyone without JavaScript. The animation then drives `textContent`
 * directly — one DOM write per frame instead of one React render per frame.
 */
export function Counter({
  value,
  suffix = "",
  duration = 1800,
  className,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") return;

    const render = (n: number) => {
      node.textContent = `${n.toLocaleString("en-US")}${suffix}`;
    };

    render(0);

    let raf = 0;
    let start = 0;

    const step = (now: number) => {
      if (!start) start = now;
      const t = Math.min((now - start) / duration, 1);
      // easeOutExpo — fast, then settling; matches the site's motion curve
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      render(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          raf = requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      render(value);
    };
  }, [value, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
