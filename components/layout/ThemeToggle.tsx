"use client";

import { IconMoon, IconSun } from "@/components/ui/Icons";

export const THEME_STORAGE_KEY = "lumina-theme";

/**
 * Runs before first paint (injected in <head>) so the correct palette is
 * applied without a flash of the wrong theme.
 */
export const themeInitScript = `(function(){try{var k="${THEME_STORAGE_KEY}";var s=localStorage.getItem(k);var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light";}catch(_){}})();`;

/**
 * Deliberately stateless. The `.dark` class on <html> is the single source of
 * truth, and the two icons cross-fade purely through the `dark:` variant — so
 * there is no hydration mismatch and no post-mount re-render.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const el = document.documentElement;
    const next = !el.classList.contains("dark");
    el.classList.toggle("dark", next);
    el.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* storage unavailable — the theme simply will not persist */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`relative grid size-10 shrink-0 place-items-center rounded-full border border-line-strong
        text-ink-soft transition-all duration-500 [transition-timing-function:var(--ease-out-expo)]
        hover:border-gold/50 hover:text-gold hover:shadow-[0_0_0_4px_rgb(200_169_106/0.1)] ${className}`}
    >
      <IconSun
        className="absolute size-[1.05rem] scale-100 rotate-0 opacity-100 transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] dark:scale-50 dark:rotate-90 dark:opacity-0"
      />
      <IconMoon
        className="absolute size-[1.05rem] scale-50 -rotate-90 opacity-0 transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </button>
  );
}
