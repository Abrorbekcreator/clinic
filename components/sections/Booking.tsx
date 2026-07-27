"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Eyebrow, Glow, cn } from "@/components/ui/Primitives";
import { DatePicker } from "@/components/ui/DatePicker";
import {
  formatPhone,
  hasErrors,
  isClosedDay,
  maxDateISO,
  slotsForDate,
  todayISO,
  validateAppointment,
  weekdayOf,
  type AppointmentInput,
  type FieldErrors,
} from "@/lib/validation";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconMessage,
  IconPhone,
  IconShield,
  IconTelegram,
  IconUser,
} from "@/components/ui/Icons";

const EMPTY: AppointmentInput = {
  name: "",
  phone: "",
  telegram: "",
  date: "",
  time: "",
  message: "",
  company: "",
};

const assurances = [
  "Confirmation call within one working hour",
  "No payment or card details required to book",
  "Free to reschedule up to 24 hours before",
];

/* ------------------------------------------------------------ field shell */

function Field({
  label,
  htmlFor,
  error,
  optional,
  note,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  /** Small right-aligned hint; takes the place of the "Optional" tag. */
  note?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const hint = note ?? (optional ? "Optional" : null);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-baseline justify-between gap-3 text-[0.8rem] font-medium tracking-wide text-ink-soft"
      >
        {label}
        {hint ? (
          <span className="shrink-0 text-[0.72rem] font-normal text-ink-muted">
            {hint}
          </span>
        ) : null}
      </label>
      {children}
      <p
        id={`${htmlFor}-error`}
        role="alert"
        className={cn(
          "min-h-[1.05rem] text-[0.76rem] leading-tight transition-all duration-300",
          error ? "text-red-600 opacity-100 dark:text-red-400" : "opacity-0",
        )}
      >
        {error ?? ""}
      </p>
    </div>
  );
}

const controlClasses =
  "h-12 w-full rounded-2xl border bg-surface/60 px-4 text-[0.94rem] text-ink " +
  "placeholder:text-ink-muted/70 transition-all duration-400 " +
  "[transition-timing-function:var(--ease-out-expo)] " +
  "focus:border-gold focus:bg-surface focus:shadow-[0_0_0_4px_rgb(200_169_106/0.12)] focus:outline-none";

/* --------------------------------------------------------- caret keeping */

const digitsBefore = (value: string, caret: number) =>
  value.slice(0, caret).replace(/\D/g, "").length;

/** Position in `value` that sits just after its `count`-th digit. */
function caretAfterDigits(value: string, count: number): number {
  if (count <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < value.length; i += 1) {
    if (/\d/.test(value[i])) {
      seen += 1;
      if (seen === count) return i + 1;
    }
  }
  return value.length;
}

/* ------------------------------------------------------------------ form */

export function Booking() {
  const [values, setValues] = useState<AppointmentInput>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formError, setFormError] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  const phoneRef = useRef<HTMLInputElement>(null);
  const phoneCaret = useRef<number | null>(null);

  const minDate = useMemo(() => todayISO(), []);
  const maxDate = useMemo(() => maxDateISO(), []);

  /** Only the slots the clinic works that day — Saturdays finish early. */
  const slots = useMemo(
    () => (values.date ? slotsForDate(values.date) : [...site.timeSlots]),
    [values.date],
  );

  const closingNote = useMemo(() => {
    const window = values.date ? site.bookingWindow[weekdayOf(values.date)] : null;
    return window ? `Closes ${window.to}` : undefined;
  }, [values.date]);

  function update<K extends keyof AppointmentInput>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    // Clear an error as soon as the visitor starts fixing it.
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (formError) setFormError("");
  }

  // Put the caret back where the visitor left it once the number has been
  // re-formatted, counting in digits so inserted brackets never shift it.
  useEffect(() => {
    const el = phoneRef.current;
    const caret = phoneCaret.current;
    if (!el || caret === null) return;
    phoneCaret.current = null;
    el.setSelectionRange(caret, caret);
  });

  function onPhoneChange(event: React.ChangeEvent<HTMLInputElement>) {
    const typed = event.target.value;
    const caret = event.target.selectionStart ?? typed.length;
    const formatted = formatPhone(typed);

    phoneCaret.current =
      caret === typed.length
        ? formatted.length
        : caretAfterDigits(formatted, digitsBefore(typed, caret));

    update("phone", formatted);
  }

  /** A new date can invalidate the chosen time, so drop it rather than carry it. */
  function onDateChange(date: string) {
    setValues((v) => ({
      ...v,
      date,
      time: slotsForDate(date).includes(v.time) ? v.time : "",
    }));
    setErrors((e) => ({ ...e, date: undefined, time: undefined }));
    if (formError) setFormError("");
  }

  function blurValidate(key: keyof AppointmentInput) {
    const next = validateAppointment(values);
    setErrors((e) => ({ ...e, [key]: next[key] }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const found = validateAppointment(values);
    if (hasErrors(found)) {
      setErrors(found);
      setStatus("idle");
      // Move focus to the first problem so keyboard and screen-reader users
      // land exactly where the correction is needed.
      const firstKey = Object.keys(found)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstKey}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: FieldErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setFormError(
          data.error ?? "Something went wrong. Please try again or call the clinic.",
        );
        setStatus("error");
        return;
      }

      setStatus("sent");
      setValues(EMPTY);
      setErrors({});
    } catch {
      setFormError(
        "We could not reach the clinic. Please check your connection or call us directly.",
      );
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <section id="booking" className="relative scroll-mt-28 py-24 md:py-32">
      <Glow className="top-24 -left-32 size-[34rem]" />
      <Glow className="right-0 bottom-0 size-[30rem]" from="rgba(213,199,170,0.42)" />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* left rail */}
          <div className="lg:pt-4">
            <Reveal>
              <Eyebrow>Book an appointment</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-balance">
                Request a time.
                <span className="text-gradient-gold"> We confirm within the hour.</span>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 text-[1.01rem] leading-[1.78] text-ink-soft text-pretty">
                Send the form and your request arrives with the clinic
                immediately. A member of the team calls you back to confirm the
                slot — usually within one working hour, always the same day.
              </p>
            </Reveal>

            <ul className="mt-9 flex flex-col gap-3.5">
              {assurances.map((a, i) => (
                <Reveal key={a} delay={200 + i * 80} as="li">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-deep dark:text-gold">
                      <IconCheck className="size-3" strokeWidth={2.5} />
                    </span>
                    <span className="text-[0.92rem] text-ink-soft">{a}</span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={420}>
              <div className="glass mt-10 rounded-[var(--radius-xl2)] p-6 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-3">
                  <IconShield className="size-5 shrink-0 text-gold" />
                  <p className="text-[0.88rem] font-medium">
                    Your details stay between us
                  </p>
                </div>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-ink-muted text-pretty">
                  Requests are delivered straight to the clinic&rsquo;s private
                  Telegram channel over an encrypted connection. Nothing is
                  stored on this website, shared with third parties or used for
                  marketing.
                </p>
              </div>
            </Reveal>

            <Reveal delay={480}>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-[0.88rem]">
                <span className="text-ink-muted">Prefer to talk?</span>
                <a
                  href={site.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-medium transition-colors hover:text-gold"
                >
                  <IconPhone className="size-4 text-gold" />
                  {site.contact.phone}
                </a>
              </div>
            </Reveal>
          </div>

          {/* form card */}
          <Reveal delay={120}>
            {/* Not clipped: the calendar popover has to be able to hang past
                the card's lower edge. The gold hairline below fades out at
                both ends, so nothing shows outside the rounded corners. */}
            <div className="glass relative rounded-[var(--radius-xl3)] p-6 shadow-[var(--shadow-lift)] sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
              />

              {/* success state */}
              {status === "sent" ? (
                <div
                  className="animate-fade-up flex min-h-[30rem] flex-col items-center justify-center px-4 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <span className="relative grid size-20 place-items-center rounded-full bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d] shadow-[var(--shadow-gold)]">
                    <span
                      aria-hidden="true"
                      className="animate-pulse-ring absolute inset-0 rounded-full bg-gold"
                    />
                    <IconCheck className="size-9" strokeWidth={2} />
                  </span>
                  <h3 className="mt-8 font-display text-[1.85rem] leading-snug text-balance">
                    Thank you! Your appointment request has been sent
                    successfully.
                  </h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-soft text-pretty">
                    We have received your details and will call you back to
                    confirm the exact time — usually within one working hour.
                  </p>
                  <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={site.contact.telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[0.88rem] transition-all duration-500 hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold"
                    >
                      <IconTelegram className="size-4" />
                      Message us on Telegram
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="rounded-full px-5 py-2.5 text-[0.88rem] text-ink-muted underline-offset-4 transition-colors hover:text-gold hover:underline"
                    >
                      Book another appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={onSubmit}
                  noValidate
                  className="flex flex-col"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-[1.6rem] tracking-[-0.01em]">
                      Appointment request
                    </h3>
                    <span className="hidden rounded-full border border-gold/30 bg-gold/[0.08] px-3 py-1.5 text-[0.7rem] tracking-wide text-gold-deep sm:inline-block dark:text-gold">
                      Replies same day
                    </span>
                  </div>

                  {/* honeypot — hidden from people, tempting to bots */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] size-px overflow-hidden opacity-0"
                  >
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.company}
                      onChange={(e) => update("company", e.target.value)}
                    />
                  </div>

                  <div className="mt-7 grid gap-x-5 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="name" error={errors.name}>
                      <div className="relative">
                        <IconUser className="pointer-events-none absolute top-1/2 left-4 size-[1.05rem] -translate-y-1/2 text-ink-muted" />
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Margaret Hollis"
                          value={values.name}
                          onChange={(e) => update("name", e.target.value)}
                          onBlur={() => blurValidate("name")}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby="name-error"
                          className={cn(
                            controlClasses,
                            "pl-11",
                            errors.name ? "border-red-500/70" : "border-line-strong",
                          )}
                        />
                      </div>
                    </Field>

                    <Field label="Phone number" htmlFor="phone" error={errors.phone}>
                      <div className="relative">
                        <IconPhone className="pointer-events-none absolute top-1/2 left-4 size-[1.05rem] -translate-y-1/2 text-ink-muted" />
                        <input
                          ref={phoneRef}
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          inputMode="tel"
                          autoComplete="tel"
                          maxLength={24}
                          placeholder="+1 (415) 555-0142"
                          value={values.phone}
                          onChange={onPhoneChange}
                          onBlur={() => blurValidate("phone")}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby="phone-error"
                          className={cn(
                            controlClasses,
                            "pl-11",
                            errors.phone ? "border-red-500/70" : "border-line-strong",
                          )}
                        />
                      </div>
                    </Field>

                    <Field
                      label="Telegram username"
                      htmlFor="telegram"
                      error={errors.telegram}
                      optional
                      className="sm:col-span-2"
                    >
                      <div className="relative">
                        <IconTelegram className="pointer-events-none absolute top-1/2 left-4 size-[1.05rem] -translate-y-1/2 text-ink-muted" />
                        <input
                          id="telegram"
                          name="telegram"
                          type="text"
                          autoComplete="off"
                          placeholder="@username"
                          value={values.telegram}
                          onChange={(e) => update("telegram", e.target.value)}
                          onBlur={() => blurValidate("telegram")}
                          aria-invalid={Boolean(errors.telegram)}
                          aria-describedby="telegram-error"
                          className={cn(
                            controlClasses,
                            "pl-11",
                            errors.telegram ? "border-red-500/70" : "border-line-strong",
                          )}
                        />
                      </div>
                    </Field>

                    <Field label="Preferred date" htmlFor="date" error={errors.date}>
                      <DatePicker
                        id="date"
                        name="date"
                        value={values.date}
                        min={minDate}
                        max={maxDate}
                        invalid={Boolean(errors.date)}
                        describedBy="date-error"
                        isDisabled={isClosedDay}
                        note="Sundays are held for emergencies — please telephone the clinic instead."
                        onChange={onDateChange}
                      />
                    </Field>

                    <Field
                      label="Preferred time"
                      htmlFor="time"
                      error={errors.time}
                      note={closingNote}
                    >
                      <div className="relative">
                        <IconClock className="pointer-events-none absolute top-1/2 left-4 size-[1.05rem] -translate-y-1/2 text-ink-muted" />
                        <select
                          id="time"
                          name="time"
                          required
                          value={values.time}
                          onChange={(e) => update("time", e.target.value)}
                          onBlur={() => blurValidate("time")}
                          aria-invalid={Boolean(errors.time)}
                          aria-describedby="time-error"
                          className={cn(
                            controlClasses,
                            "cursor-pointer appearance-none pr-10 pl-11",
                            errors.time ? "border-red-500/70" : "border-line-strong",
                            !values.time && "text-ink-muted/70",
                          )}
                        >
                          <option value="">Select a time</option>
                          {slots.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m6 9.5 6 6 6-6" />
                        </svg>
                      </div>
                    </Field>

                    <Field
                      label="Message"
                      htmlFor="message"
                      error={errors.message}
                      optional
                      className="sm:col-span-2"
                    >
                      <div className="relative">
                        <IconMessage className="pointer-events-none absolute top-3.5 left-4 size-[1.05rem] text-ink-muted" />
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          maxLength={1000}
                          placeholder="Tell us briefly what brings you in — symptoms, previous treatment, or anything we should know."
                          value={values.message}
                          onChange={(e) => update("message", e.target.value)}
                          onBlur={() => blurValidate("message")}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby="message-error"
                          className={cn(
                            controlClasses,
                            "h-auto resize-y py-3.5 pl-11 leading-relaxed",
                            errors.message ? "border-red-500/70" : "border-line-strong",
                          )}
                        />
                      </div>
                    </Field>
                  </div>

                  {/* form-level error */}
                  {formError ? (
                    <p
                      role="alert"
                      className="animate-fade-up mt-1 rounded-2xl border border-red-500/30 bg-red-500/[0.07] px-4 py-3 text-[0.85rem] text-red-700 dark:text-red-300"
                    >
                      {formError}
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={sending}
                    className="mt-5 w-full"
                  >
                    {sending ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="size-4 animate-spin rounded-full border-2 border-[#17140d]/30 border-t-[#17140d]"
                        />
                        Sending your request…
                      </>
                    ) : (
                      <>
                        Send appointment request
                        <IconArrowRight className="size-[1.05rem] transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>

                  <p className="mt-4 text-center text-[0.76rem] leading-relaxed text-ink-muted text-pretty">
                    By sending this request you agree to be contacted about your
                    appointment. This form is not for medical emergencies — for
                    sudden vision loss or eye injury, call{" "}
                    <a
                      href={site.contact.phoneHref}
                      className="text-gold underline-offset-2 hover:underline"
                    >
                      {site.contact.phone}
                    </a>{" "}
                    immediately.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
