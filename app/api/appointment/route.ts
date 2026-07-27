import { NextResponse, type NextRequest } from "next/server";
import {
  hasErrors,
  normaliseTelegram,
  validateAppointment,
  type AppointmentInput,
} from "@/lib/validation";

/**
 * Receives an appointment request and forwards it to the practice's Telegram
 * chat.
 *
 * The bot token stays on the server — it is never shipped to the browser.
 * Putting it in client code would let anyone read it from the bundle and take
 * over the bot, so the form always posts here first.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TELEGRAM_API = "https://api.telegram.org";

/* ----------------------------------------------------------- rate limiting */
/* Small in-memory guard against a single client flooding the chat. It resets
   on redeploy and is per-instance — enough for a brochure site. Swap for
   Upstash/Redis if you need it enforced across regions. */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 5000) hits.clear(); // crude bound on memory
  return recent.length > MAX_PER_WINDOW;
}

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (
    fwd?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

/* ------------------------------------------------------------- formatting */

/** Escapes the five characters that matter for Telegram's HTML parse mode. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function buildMessage(data: Required<Pick<AppointmentInput, "name" | "phone" | "date" | "time">> & {
  telegram: string;
  message: string;
}): string {
  const lines = [
    "🩺 <b>New Appointment Request</b>",
    "",
    `👤 <b>Name:</b> ${esc(data.name)}`,
    `📞 <b>Phone:</b> ${esc(data.phone)}`,
  ];

  if (data.telegram) {
    lines.push(`✈️ <b>Telegram:</b> @${esc(data.telegram)}`);
  }

  lines.push(
    `📅 <b>Date:</b> ${esc(formatDate(data.date))}`,
    `⏰ <b>Time:</b> ${esc(data.time)}`,
    `💬 <b>Message:</b> ${data.message ? esc(data.message) : "—"}`,
  );

  return lines.join("\n");
}

/* ------------------------------------------------------------------ route */

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error(
      "[appointment] TELEGRAM_BOT_TOKEN and/or TELEGRAM_CHAT_ID are not set.",
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Online booking is temporarily unavailable. Please call the clinic and we will book you in.",
      },
      { status: 503 },
    );
  }

  if (rateLimited(clientKey(req))) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  let body: Partial<AppointmentInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  const errors = validateAppointment(body);
  if (hasErrors(errors)) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  }

  const text = buildMessage({
    name: body.name!.trim(),
    phone: body.phone!.trim(),
    telegram: normaliseTelegram(body.telegram ?? ""),
    date: body.date!.trim(),
    time: body.time!.trim(),
    message: (body.message ?? "").trim(),
  });

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    const res = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[appointment] Telegram rejected the message:", res.status, detail);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not deliver your request just now. Please call the clinic or try again shortly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[appointment] Failed to reach Telegram:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not deliver your request just now. Please call the clinic or try again shortly.",
      },
      { status: 502 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
