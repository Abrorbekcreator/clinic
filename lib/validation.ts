/**
 * One set of rules used by both the browser form and the API route, so the
 * client never accepts something the server would reject (and vice versa).
 */

import { site } from "@/lib/site";

export type AppointmentInput = {
  name: string;
  phone: string;
  telegram?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  message?: string;
  /** Honeypot — must stay empty. */
  company?: string;
};

export type FieldErrors = Partial<Record<keyof AppointmentInput, string>>;

export const LIMITS = {
  name: { min: 2, max: 80 },
  phone: { min: 7, max: 24 },
  telegram: { max: 32 },
  message: { max: 1000 },
  /** How far ahead a booking may be requested. */
  maxDaysAhead: 180,
} as const;

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s'’.-]*$/u;
const PHONE_RE = /^\+?[\d\s().-]{7,24}$/;
const TELEGRAM_RE = /^[A-Za-z][A-Za-z0-9_]{4,31}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Today's date in the visitor's/server's local zone as YYYY-MM-DD. */
export function todayISO(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function maxDateISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + LIMITS.maxDaysAhead);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Strips a leading @ and surrounding whitespace from a Telegram handle. */
export function normaliseTelegram(value: string): string {
  return value.trim().replace(/^@+/, "");
}

/* ------------------------------------------------------ opening schedule */

/** Minutes since midnight for an "HH:MM" string. */
const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Time kept free at the end of the day for the consultation itself. */
const CONSULTATION_MINUTES = 60;

/**
 * Weekday of a YYYY-MM-DD string, 0 = Sunday. Read in UTC so the answer does
 * not shift for visitors east or west of the server.
 */
export function weekdayOf(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

/** The slots the clinic actually offers on a date. Empty when it is closed. */
export function slotsForDate(date: string): string[] {
  const window = site.bookingWindow[weekdayOf(date)];
  if (!window) return [];

  const opens = minutesOf(window.from);
  const lastStart = minutesOf(window.to) - CONSULTATION_MINUTES;
  return site.timeSlots.filter((slot) => {
    const at = minutesOf(slot);
    return at >= opens && at <= lastStart;
  });
}

/** True when the practice takes emergencies only on that date. */
export const isClosedDay = (date: string) => slotsForDate(date).length === 0;

/* --------------------------------------------------------------- phone */

/** Groups a ten-digit North-American number as (415) 555-0142. */
function groupNanp(local: string): string {
  if (local.length <= 3) return local;
  if (local.length <= 6) return `(${local.slice(0, 3)}) ${local.slice(3)}`;
  return `(${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`;
}

/**
 * Formats a phone number as it is typed.
 *
 * North-American numbers get the familiar bracketed grouping. Everything else
 * is left with whatever spacing the visitor typed — international formats vary
 * far too much to guess at, and re-grouping a number mid-keystroke is worse
 * than leaving it alone. A country code is only assumed when a "+" was typed,
 * so the first digits of a domestic number are never mistaken for one.
 */
export function formatPhone(raw: string): string {
  const plus = raw.trimStart().startsWith("+");
  const digits = raw.replace(/\D/g, "");
  if (!digits) return plus ? "+" : "";

  const country = plus && digits.startsWith("1") ? "1" : "";
  const local = digits.slice(country.length);

  // Longer than a NANP number means it is international — tidy the spacing only.
  if (local.length > 10) return raw.replace(/\s{2,}/g, " ");
  if (!country && plus) return raw.replace(/\s{2,}/g, " ");

  return (country ? "+1 " : "") + groupNanp(local);
}

export function validateAppointment(input: Partial<AppointmentInput>): FieldErrors {
  const errors: FieldErrors = {};

  // Honeypot: a filled value means a bot. Reported as a generic failure.
  if (input.company && input.company.trim() !== "") {
    errors.company = "Submission rejected.";
  }

  const name = (input.name ?? "").trim();
  if (!name) {
    errors.name = "Please enter your full name.";
  } else if (name.length < LIMITS.name.min) {
    errors.name = "Name is too short.";
  } else if (name.length > LIMITS.name.max) {
    errors.name = `Name must be under ${LIMITS.name.max} characters.`;
  } else if (!NAME_RE.test(name)) {
    errors.name = "Please use letters, spaces, hyphens or apostrophes only.";
  }

  const phone = (input.phone ?? "").trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Please enter a phone number we can reach you on.";
  } else if (!PHONE_RE.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Enter a valid phone number, e.g. +1 415 555 0142.";
  }

  const telegram = normaliseTelegram(input.telegram ?? "");
  if (telegram && !TELEGRAM_RE.test(telegram)) {
    errors.telegram =
      "Usernames are 5–32 characters: letters, numbers and underscores.";
  }

  const date = (input.date ?? "").trim();
  if (!date) {
    errors.date = "Please choose a preferred date.";
  } else if (!DATE_RE.test(date) || Number.isNaN(Date.parse(date))) {
    errors.date = "Please choose a valid date.";
  } else if (date < todayISO()) {
    errors.date = "Please choose today or a future date.";
  } else if (date > maxDateISO()) {
    errors.date = "Please choose a date within the next six months.";
  } else if (isClosedDay(date)) {
    errors.date =
      "The clinic is closed for routine appointments that day — please call us for an emergency.";
  }

  const time = (input.time ?? "").trim();
  if (!time) {
    errors.time = "Please choose a preferred time.";
  } else if (!TIME_RE.test(time)) {
    errors.time = "Please choose a valid time.";
  } else if (!errors.date && !slotsForDate(date).includes(time)) {
    errors.time = "That time is not offered on the date you chose.";
  }

  const message = (input.message ?? "").trim();
  if (message.length > LIMITS.message.max) {
    errors.message = `Please keep your message under ${LIMITS.message.max} characters.`;
  }

  return errors;
}

export const hasErrors = (errors: FieldErrors) => Object.keys(errors).length > 0;
