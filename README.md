# Lumina Eye Clinic — premium ophthalmology website

A production-ready marketing site for a private eye doctor, built with the
Next.js App Router, TypeScript and Tailwind CSS v4. Appointment requests are
delivered straight to a Telegram chat.

---

## 1. Quick start

```bash
npm install
cp .env.example .env.local     # then fill in the two Telegram values
npm run dev                    # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

---

## 2. Connecting your Telegram bot

The booking form posts to `/api/appointment`, and **the server** calls the
Telegram API. Your bot token stays on the server and is never sent to the
browser — if it were in client-side code, anyone could read it out of the
JavaScript bundle and take over your bot.

Put both values in `.env.local`:

```env
TELEGRAM_BOT_TOKEN=8123456789:AAF-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TELEGRAM_CHAT_ID=123456789
```

**Finding your chat id:** send any message to your bot, then open
`https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates` in a browser and read
`result[0].message.chat.id`. To deliver into a group instead, add the bot to the
group and use that group's id (group ids are negative, e.g. `-1001234567890`).

Each booking arrives formatted like this:

```
🩺 New Appointment Request

👤 Name: Margaret Hollis
📞 Phone: +1 415 555 0142
✈️ Telegram: @margaret_h
📅 Date: Wednesday, 5 August 2026
⏰ Time: 10:30
💬 Message: Blurred vision at night.
```

The Telegram line only appears when the visitor filled in that optional field.

### When deploying

Set the same two variables in your host's environment settings (on Vercel:
Project → Settings → Environment Variables). Also set `NEXT_PUBLIC_SITE_URL` to
your real domain so canonical URLs, `sitemap.xml` and Open Graph tags are
correct.

If the variables are missing the form does not fail silently — it returns a
clear message asking the visitor to phone the clinic instead.

---

## 3. Making it yours

Almost everything is driven from a few data files, so you rarely need to touch
components:

| What you want to change | File |
| --- | --- |
| Clinic name, doctor name, phone, Telegram, Instagram, address, opening hours, map, statistics, bookable time slots | `lib/site.ts` |
| Blog articles | `lib/blog.ts` |
| FAQ questions and answers | `lib/faq.ts` |
| Services list | `components/sections/Services.tsx` |
| Patient reviews | `components/sections/Testimonials.tsx` |
| Biography, timeline, certificates | `components/sections/About.tsx` |
| Colours, typography, animation curves | `app/globals.css` |

### Replacing the doctor's photo

`public/images/doctor.svg` is an illustrated placeholder. Drop your real photo
into `public/images/` and point `site.doctor.photo` at it:

```ts
photo: "/images/doctor.jpg",
```

Portrait orientation around 640×800 works best. Next.js optimises it
automatically — no other change needed.

### The Google Map

`site.contact.mapsEmbed` holds the embed URL. Replace it with your own: open
Google Maps → Share → Embed a map → copy the `src` from the iframe.

---

## 4. Project structure

```
app/
  layout.tsx              root layout, fonts, SEO metadata, theme bootstrap
  page.tsx                home page + JSON-LD structured data
  globals.css             design tokens, utilities, animations
  not-found.tsx           404
  icon.svg                favicon
  robots.ts / sitemap.ts  generated at build time
  api/appointment/        POST endpoint that sends to Telegram
  blog/                   article index and individual articles

components/
  layout/                 Navbar, Footer, FloatingActions, ThemeToggle
  sections/               Hero, About, Services, WhyChooseMe, Testimonials,
                          Booking, Faq, Journal, Contact
  ui/                     Primitives, Icons, Reveal, Counter, EyeIllustration

lib/
  site.ts                 all clinic/doctor data
  blog.ts                 article content
  faq.ts                  FAQ content
  validation.ts           booking rules shared by browser and server
```

---

## 5. What is built in

**Booking form** — validates name, phone, optional Telegram username, date,
time and message in the browser *and* again on the server using the same rules
(`lib/validation.ts`), so nothing invalid reaches your chat. Dates are limited
to today through six months ahead. A hidden honeypot field silently rejects
bots, and the endpoint rate-limits to five submissions per IP per ten minutes.
On success the form shows: *"Thank you! Your appointment request has been sent
successfully."*

**Design** — warm white `#FAF8F3`, gold `#C8A96A`, soft beige and dark charcoal;
glassmorphism panels; Cormorant Garamond for display type with Inter for text.

**Dark mode** — toggled from the navigation and remembered in `localStorage`. A
tiny inline script applies the saved theme before first paint, so there is no
flash of the wrong colours.

**Motion** — scroll reveals, counting statistics and hover transitions built on
IntersectionObserver and CSS only (no animation library). Everything is disabled
under `prefers-reduced-motion`.

**SEO** — per-page metadata, Open Graph and Twitter cards, canonical URLs,
`sitemap.xml`, `robots.txt`, and JSON-LD for `MedicalClinic`, `Physician`,
`FAQPage` and each article.

**Accessibility** — skip link, visible focus rings, labelled form fields with
`aria-invalid` and live error messages, focus moved to the first invalid field
on submit, keyboard-operable FAQ accordion and mobile menu, and semantic
landmarks throughout.

**Performance** — every page except the API route is statically prerendered.
Zero runtime UI dependencies beyond React; all icons and illustrations are
inline SVG.

**Also included** — sticky navigation with scroll-spy, floating
Telegram/WhatsApp/booking button, responsive layouts from 320px up, security
headers (`next.config.ts`), and a styled 404 page.

---

## 6. Before you go live

- Content is illustrative. Replace the biography, credentials, statistics and
  patient reviews with real, verifiable information — health claims and
  testimonials are regulated in most countries.
- The site collects personal data through the booking form. Add a privacy policy
  covering how requests are handled, and check local medical-advertising rules.
