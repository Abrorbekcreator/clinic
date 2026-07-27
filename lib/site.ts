/**
 * Single source of truth for every piece of clinic/doctor information on the site.
 * Edit this file to rebrand the whole website — nothing else needs to change.
 */

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumina-eye.com",

  clinic: {
    name: "Lumina Eye Clinic",
    shortName: "Lumina",
    tagline: "Private Ophthalmology Practice",
    legalName: "Lumina Eye Clinic LLC",
  },

  doctor: {
    name: "Dr. Elena Novak",
    shortName: "Dr. Novak",
    credentials: "MD, PhD, FEBO",
    title: "Consultant Ophthalmic Surgeon",
    specialty: "Cataract, Refractive & Glaucoma Surgery",
    photo: "/images/doctor.svg",
  },

  contact: {
    phone: "+1 (415) 555-0142",
    phoneHref: "tel:+14155550142",
    email: "hello@lumina-eye.com",
    telegram: "lumina_eye",
    telegramHref: "https://t.me/lumina_eye",
    whatsappHref: "https://wa.me/14155550142",
    instagram: "lumina.eye.clinic",
    instagramHref: "https://instagram.com/lumina.eye.clinic",
    address: {
      street: "128 Wilshire Boulevard, Suite 900",
      city: "San Francisco",
      region: "CA",
      postalCode: "94104",
      country: "US",
      full: "128 Wilshire Boulevard, Suite 900, San Francisco, CA 94104",
    },
    geo: { lat: 37.7915, lng: -122.4012 },
    mapsEmbed:
      "https://www.google.com/maps?q=San+Francisco+Financial+District&output=embed",
    mapsLink: "https://maps.google.com/?q=128+Wilshire+Boulevard+San+Francisco",
  },

  hours: [
    { day: "Monday – Friday", time: "09:00 — 19:00" },
    { day: "Saturday", time: "10:00 — 16:00" },
    { day: "Sunday", time: "Emergency only" },
  ],

  stats: [
    { value: 18, suffix: "+", label: "Years of practice" },
    { value: 12400, suffix: "+", label: "Patients treated" },
    { value: 4200, suffix: "+", label: "Surgeries performed" },
    { value: 99, suffix: "%", label: "Patient satisfaction" },
  ],

  /**
   * When routine appointments can start, indexed by weekday (0 = Sunday).
   * `null` means the clinic takes emergencies only that day, so the booking
   * form does not offer it. Mirrors `hours` above — keep the two in step.
   */
  bookingWindow: [
    null, // Sunday — emergencies only
    { from: "09:00", to: "19:00" }, // Monday
    { from: "09:00", to: "19:00" },
    { from: "09:00", to: "19:00" },
    { from: "09:00", to: "19:00" },
    { from: "09:00", to: "19:00" }, // Friday
    { from: "10:00", to: "16:00" }, // Saturday
  ],

  /** Slot options offered in the booking form. */
  timeSlots: [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
  ],
} as const;

export type Site = typeof site;
