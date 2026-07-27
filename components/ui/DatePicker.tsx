"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "./Primitives";
import { IconCalendar, IconChevronLeft, IconChevronRight } from "./Icons";

/**
 * Calendar field for the booking form.
 *
 * The native date input was doing two things badly: it renders differently in
 * every browser, and it cannot grey out the days the clinic is shut. This picker
 * shows the practice's real availability, so a visitor never chooses a day that
 * the form will only reject afterwards.
 *
 * Every date is handled as a YYYY-MM-DD string read in UTC. Doing the arithmetic
 * in local time would shift the day for anyone east or west of the server.
 */

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const pad = (n: number) => String(n).padStart(2, "0");

const toISO = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

const at = (value: string) => new Date(`${value}T00:00:00Z`);

const fromDate = (d: Date) =>
  toISO(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());

/** Monday-first column index, since the clinic's week runs Monday to Saturday. */
const columnOf = (value: string) => (at(value).getUTCDay() + 6) % 7;

const monthLabel = (value: string) =>
  at(value).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const longDate = (value: string) =>
  at(value).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function addDays(value: string, delta: number): string {
  const d = at(value);
  d.setUTCDate(d.getUTCDate() + delta);
  return fromDate(d);
}

/** Adds months, clamping to the last day when the target month is shorter. */
function addMonths(value: string, delta: number): string {
  const d = at(value);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + delta);
  const lastDay = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0),
  ).getUTCDate();
  d.setUTCDate(Math.min(day, lastDay));
  return fromDate(d);
}

type Props = {
  id: string;
  name: string;
  value: string;
  /** Earliest and latest selectable dates, inclusive. */
  min: string;
  max: string;
  invalid?: boolean;
  describedBy?: string;
  placeholder?: string;
  /** Days the clinic does not take routine appointments. */
  isDisabled?: (date: string) => boolean;
  /** Shown under the grid to explain why some days are greyed out. */
  note?: string;
  onChange: (date: string) => void;
};

export function DatePicker({
  id,
  name,
  value,
  min,
  max,
  invalid,
  describedBy,
  placeholder = "Select a date",
  isDisabled,
  note,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  // The month on screen is the month of the focused day, so paging the calendar
  // and moving the selection can never drift out of step.
  const [focused, setFocused] = useState(value || min);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const blocked = (date: string) =>
    date < min || date > max || Boolean(isDisabled?.(date));

  const clamp = (date: string) => (date < min ? min : date > max ? max : date);

  /** First bookable day on or after `from`, so opening never lands on a shut day. */
  function firstOpenDay(from: string): string {
    let day = clamp(from);
    for (let i = 0; i < 21 && blocked(day) && day < max; i += 1) {
      day = addDays(day, 1);
    }
    return day;
  }

  function closePanel(restoreFocus = true) {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }

  function select(date: string) {
    if (blocked(date)) return;
    onChange(date);
    closePanel();
  }

  /** Arrow-key movement refuses to leave the range; paging clamps into it. */
  const moveTo = (date: string) => {
    if (date >= min && date <= max) setFocused(date);
  };
  const pageMonths = (delta: number) => setFocused(clamp(addMonths(focused, delta)));

  // Close when the visitor clicks anywhere else on the page.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the keyboard focus on whichever day is currently roving.
  useEffect(() => {
    if (!open) return;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)
      ?.focus();
  }, [open, focused]);

  function onGridKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      closePanel();
      return;
    }
    if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      pageMonths(event.key === "PageUp" ? -1 : 1);
      return;
    }

    const steps: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -columnOf(focused),
      End: 6 - columnOf(focused),
    };
    const step = steps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    moveTo(addDays(focused, step));
  }

  /* --------------------------------------------------------------- grid */

  const cursor = at(focused);
  const year = cursor.getUTCFullYear();
  const month = cursor.getUTCMonth();
  const monthStart = toISO(year, month, 1);
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  const cells: (string | null)[] = [
    ...Array.from({ length: columnOf(monthStart) }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => toISO(year, month, i + 1)),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: (string | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const today = fromDate(new Date());

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        id={id}
        name={name}
        onClick={() => {
          if (open) return closePanel();
          setFocused(value || firstOpenDay(min));
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        // Not aria-invalid: a button does not support it. The error itself is
        // announced through the describedby paragraph, which carries role=alert.
        aria-describedby={describedBy}
        className={cn(
          "flex h-12 w-full items-center gap-3 rounded-2xl border bg-surface/60 px-4 text-left",
          "text-[0.94rem] transition-all duration-400 [transition-timing-function:var(--ease-out-expo)]",
          "focus:border-gold focus:bg-surface focus:shadow-[0_0_0_4px_rgb(200_169_106/0.12)] focus:outline-none",
          invalid ? "border-red-500/70" : "border-line-strong",
          open && "border-gold bg-surface",
        )}
      >
        <IconCalendar className="size-[1.05rem] shrink-0 text-ink-muted" />
        <span className={cn("truncate", value ? "text-ink" : "text-ink-muted/70")}>
          {value ? longDate(value) : placeholder}
        </span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Choose an appointment date"
          style={{ animation: "fade-up 0.28s var(--ease-out-expo) both" }}
          className="glass absolute left-0 z-30 mt-2 w-[19.5rem] max-w-[calc(100vw-2.5rem)] rounded-[var(--radius-xl2)] p-4 shadow-[var(--shadow-lift)]"
        >
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => pageMonths(-1)}
              disabled={monthStart <= min}
              aria-label="Previous month"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-ink-soft transition-colors duration-300 hover:border-gold/50 hover:text-gold disabled:pointer-events-none disabled:opacity-35"
            >
              <IconChevronLeft className="size-4" />
            </button>
            <p aria-live="polite" className="font-display text-[1.05rem] tracking-[-0.01em]">
              {monthLabel(focused)}
            </p>
            <button
              type="button"
              onClick={() => pageMonths(1)}
              disabled={addMonths(monthStart, 1) > max}
              aria-label="Next month"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-ink-soft transition-colors duration-300 hover:border-gold/50 hover:text-gold disabled:pointer-events-none disabled:opacity-35"
            >
              <IconChevronRight className="size-4" />
            </button>
          </div>

          <div ref={gridRef} role="grid" onKeyDown={onGridKeyDown} className="mt-4">
            <div role="row" className="grid grid-cols-7">
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  role="columnheader"
                  aria-label={day}
                  className="pb-2 text-center text-[0.68rem] font-medium tracking-wide text-ink-muted uppercase"
                >
                  {day.slice(0, 2)}
                </span>
              ))}
            </div>

            {weeks.map((week, w) => (
              <div role="row" key={w} className="grid grid-cols-7">
                {week.map((date, i) =>
                  date === null ? (
                    <span role="gridcell" key={`pad-${i}`} />
                  ) : (
                    <span
                      role="gridcell"
                      key={date}
                      aria-selected={date === value}
                      className="p-0.5"
                    >
                      <button
                        type="button"
                        data-date={date}
                        tabIndex={date === focused ? 0 : -1}
                        disabled={blocked(date)}
                        aria-current={date === today ? "date" : undefined}
                        aria-label={longDate(date)}
                        onClick={() => select(date)}
                        className={cn(
                          "grid aspect-square w-full place-items-center rounded-xl text-[0.86rem] tabular-nums",
                          "transition-all duration-300 [transition-timing-function:var(--ease-out-expo)]",
                          "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                          "disabled:pointer-events-none disabled:text-ink-muted/35 disabled:line-through",
                          date === value
                            ? "bg-gradient-to-br from-gold-bright to-gold-deep font-medium text-[#17140d] shadow-[var(--shadow-gold)]"
                            : "text-ink-soft hover:bg-gold/12 hover:text-gold-deep dark:hover:text-gold",
                          date === today && date !== value && "ring-1 ring-gold/45 ring-inset",
                        )}
                      >
                        {at(date).getUTCDate()}
                      </button>
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>

          {note ? (
            <p className="mt-3 border-t border-line pt-3 text-[0.74rem] leading-relaxed text-ink-muted text-pretty">
              {note}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
