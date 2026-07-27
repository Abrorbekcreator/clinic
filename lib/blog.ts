/**
 * Blog content. Plain data so the section stays static, instantly rendered and
 * fully indexable — swap this for a CMS later without touching the components.
 */

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readingTime: number; // minutes
  accent: string; // hero gradient
  /** Body paragraphs; a string starting with "## " renders as a subheading,
   *  "- " as a bullet list item. */
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "daily-eye-care-habits",
    title: "Seven daily habits that protect your eyesight for life",
    excerpt:
      "Vision loss is rarely sudden. It accumulates quietly over decades — and the habits that prevent it take under ten minutes a day.",
    category: "Eye care",
    date: "2026-06-18",
    readingTime: 6,
    accent: "from-[#e9dcc0] to-[#f7f1e4]",
    body: [
      "Most of the sight-threatening conditions I treat did not appear overnight. Glaucoma, macular degeneration and diabetic retinopathy develop across years, often without a single symptom until a meaningful amount of vision is already gone. The encouraging side of that same fact is that small, consistent habits have years to compound in your favour.",
      "## 1. Have a full examination on a schedule, not on symptoms",
      "Waiting until vision blurs means waiting until damage is measurable. Adults with no risk factors should be examined every two years until 40, then annually. If you have diabetes, high blood pressure, high myopia, or a family history of glaucoma, annual examinations start immediately regardless of age.",
      "## 2. Treat sunlight as a lifetime exposure",
      "Ultraviolet damage is cumulative and irreversible. It accelerates cataract formation and contributes to macular degeneration and eyelid cancers. Wear sunglasses that block 100% of UVA and UVB — the label matters far more than the price or the darkness of the tint. Darker lenses without UV filtering are actively worse than none, because dilated pupils admit more radiation.",
      "## 3. Blink deliberately at screens",
      "Blink rate drops by roughly half during focused screen work. The tear film breaks up, the surface dries, and the result is the burning, gritty, intermittently blurred vision most office workers describe. A conscious full blink every few minutes — upper lid fully meeting lower — restores the film better than any drop.",
      "## 4. Keep the 20-20-20 rule genuinely",
      "Every 20 minutes, look at something 20 feet away for 20 seconds. This releases the sustained contraction of the ciliary muscle that produces end-of-day focusing fatigue and headaches.",
      "## 5. Eat for the retina",
      "- Lutein and zeaxanthin — kale, spinach, eggs — concentrate in the macula and filter blue light",
      "- Omega-3 fatty acids — oily fish twice weekly — measurably improve tear film quality",
      "- Vitamin C, vitamin E and zinc support the retinal pigment epithelium",
      "- Consistent blood sugar control protects retinal capillaries more than any supplement",
      "## 6. Stop smoking, without qualification",
      "Smoking multiplies the risk of macular degeneration by three to four times, doubles cataract risk, and is the single strongest modifiable risk factor for permanent central vision loss. No other habit on this list comes close in magnitude.",
      "## 7. Respect your contact lenses",
      "Sleeping in lenses not approved for overnight wear raises the risk of microbial keratitis by up to eight times. Never rinse lenses or cases with tap water. Replace the case every three months. A corneal ulcer can destroy vision in days.",
      "None of this is dramatic, and that is the point. The patients who keep excellent vision into their eighties are almost never the ones who did something extraordinary — they are the ones who never skipped an examination.",
    ],
  },
  {
    slug: "protecting-vision-from-screens",
    title: "Computer vision syndrome: what actually works",
    excerpt:
      "Blue-light glasses are the most marketed and least effective intervention. Here is what the evidence supports instead.",
    category: "Vision protection",
    date: "2026-05-30",
    readingTime: 7,
    accent: "from-[#dfe6e3] to-[#f4f1e8]",
    body: [
      "Around six in ten adults who work at a screen report eye strain, dryness, headaches or intermittent blurring. The condition is real and the mechanism is well understood. Unfortunately, the most heavily advertised solution addresses almost none of it.",
      "## Blue light is not the problem",
      "Randomised trials consistently fail to show that blue-blocking lenses reduce eye strain compared with clear lenses. The blue light emitted by a laptop is a small fraction of what you receive walking outdoors on a cloudy afternoon. What actually causes the symptoms is a combination of reduced blinking, sustained near focus, poor ergonomics and ambient glare.",
      "Blue light does have a real effect on circadian rhythm — evening screen exposure delays melatonin release and disrupts sleep. Night-shift filters are worth using for that reason. Just not for eye strain.",
      "## Fix the geometry first",
      "- Place the top of the monitor at or slightly below eye level, so your gaze angles gently downward and the lids cover more of the surface",
      "- Keep the screen 50–70 cm away — roughly an outstretched arm",
      "- Match screen brightness to the room; a display glowing in a dark room is a glare source",
      "- Position monitors perpendicular to windows, never facing or backing them",
      "- Raise text size rather than leaning in",
      "## Manage the tear film",
      "Dryness is the dominant driver of screen-related discomfort. Preservative-free artificial tears used preventively — before symptoms start, three to four times through the working day — outperform drops used reactively. A humidifier helps in air-conditioned offices. Redirect air vents away from your face.",
      "## Rule out an uncorrected prescription",
      "A surprising share of screen fatigue is simply a small uncorrected astigmatism or an early presbyopic change, where the eye compensates through constant micro-focusing effort. Adults over 40 working at screens frequently benefit from a dedicated intermediate-distance prescription rather than standard reading glasses.",
      "## When to be examined",
      "Persistent strain despite good ergonomics, headaches concentrated around the eyes, double vision, or a sudden change in how long you can comfortably read all warrant a full examination. Screen use does not cause permanent structural damage — but it frequently unmasks conditions that do.",
    ],
  },
  {
    slug: "understanding-cataracts",
    title: "Cataracts: when clouding starts and when to operate",
    excerpt:
      "Nearly everyone develops cataracts eventually. Modern surgery is a twenty-minute outpatient procedure with a very high success rate.",
    category: "Cataracts",
    date: "2026-05-12",
    readingTime: 6,
    accent: "from-[#e5dfd0] to-[#faf6ec]",
    body: [
      "The natural lens sits behind the iris and focuses light onto the retina. Over decades its proteins gradually denature and clump, scattering light instead of transmitting it cleanly. That clouding is a cataract, and it is a normal part of ageing rather than a disease you catch.",
      "## How it presents",
      "- Colours look faded, yellowed or washed out",
      "- Headlights and street lamps produce halos and starbursts at night",
      "- Reading requires steadily more light",
      "- Vision is hazy in a way new glasses stop improving",
      "- Occasionally, a temporary improvement in near vision — 'second sight' — as the lens shifts in power",
      "## What accelerates it",
      "Ultraviolet exposure, smoking, diabetes, prolonged corticosteroid use and eye trauma all bring cataracts forward, sometimes by decades. Sunglasses and blood sugar control are genuinely preventive here.",
      "## The right time to operate",
      "The old advice to wait until a cataract is 'ripe' is obsolete — it came from an era of far more invasive technique. The modern threshold is functional: we operate when the cataract interferes with the life you want to lead. Difficulty driving at night, trouble reading, hesitancy on stairs, or a hobby you have quietly given up are all valid reasons.",
      "## What the procedure involves",
      "Phacoemulsification is performed through an incision of roughly 2.2 mm, usually under topical anaesthetic drops with light sedation. Ultrasound breaks the clouded lens into fragments that are aspirated, and a folded intraocular lens is placed into the original lens capsule where it unfolds into position. The incision is small enough to self-seal without stitches.",
      "The operation itself takes about fifteen to twenty minutes. You go home the same day, typically with useful vision the following morning and full stabilisation within four to six weeks.",
      "## Choosing a lens",
      "Monofocal lenses give excellent sharpness at one distance, with reading glasses for the rest. Extended-depth-of-focus and multifocal designs reduce spectacle dependence but can introduce halos at night. Toric versions correct astigmatism. There is no universally best option — the right lens depends on your eyes, your work and how much you drive after dark. That conversation is the most important part of the consultation.",
    ],
  },
  {
    slug: "glaucoma-the-silent-thief",
    title: "Glaucoma: why the silent thief of sight is beatable",
    excerpt:
      "Half of people with glaucoma do not know they have it. Detected early, it almost never causes blindness.",
    category: "Glaucoma",
    date: "2026-04-24",
    readingTime: 7,
    accent: "from-[#dde3e0] to-[#f5f2ea]",
    body: [
      "Glaucoma is progressive damage to the optic nerve, usually — though not always — linked to pressure inside the eye. It takes peripheral vision first, and it does so with such symmetry and slowness that the brain fills in the missing regions. Patients routinely have substantial, permanent field loss before noticing anything at all.",
      "That is why glaucoma is called the silent thief of sight, and why screening rather than symptoms drives detection.",
      "## Who is at higher risk",
      "- Anyone over 60, with risk rising each decade",
      "- A parent or sibling with glaucoma — this raises risk four to nine times",
      "- People of African or Caribbean ancestry, in whom it appears earlier and progresses faster",
      "- High myopia, previous eye injury, or long-term steroid use",
      "- Diabetes and untreated high blood pressure",
      "## What an assessment involves",
      "A proper glaucoma workup is not a puff of air. It combines intraocular pressure measurement, corneal thickness (which changes how pressure readings should be interpreted), direct examination of the optic disc, visual field testing to map functional loss, and OCT imaging that measures the retinal nerve fibre layer to microns. OCT frequently detects thinning years before a field defect appears.",
      "## Treatment works",
      "The aim is to lower intraocular pressure enough to halt progression. Most patients start with once-daily prostaglandin drops, which are effective and well tolerated. Selective laser trabeculoplasty is an excellent alternative — a painless outpatient procedure that is now often offered as first-line therapy. Surgical options including minimally invasive stents and trabeculectomy are reserved for pressure that stays uncontrolled.",
      "## The part patients control",
      "Vision already lost to glaucoma cannot be recovered, so the entire strategy is preventing further loss. That makes adherence decisive. Roughly half of patients stop using their drops within a year, usually because the disease produces no symptoms to remind them. Anchoring the drop to a fixed daily routine, and keeping every follow-up appointment, is what separates stable glaucoma from progressive glaucoma.",
      "Detected early and treated consistently, the overwhelming majority of people with glaucoma keep functional vision for life.",
    ],
  },
  {
    slug: "dry-eye-disease-explained",
    title: "Dry eye disease: why drops alone rarely fix it",
    excerpt:
      "Most dry eye is not a water shortage — it is an oil problem. Treating the wrong mechanism is why so many patients stay uncomfortable.",
    category: "Dry eyes",
    date: "2026-04-02",
    readingTime: 6,
    accent: "from-[#e8ded1] to-[#f9f4e9]",
    body: [
      "The tear film has three layers: an inner mucin layer that helps tears adhere, a middle aqueous layer produced by the lacrimal gland, and an outer lipid layer secreted by the meibomian glands along the lid margins. That oily outer layer stops the tears beneath it from evaporating.",
      "In roughly eight out of ten cases, dry eye is evaporative — the glands are blocked or their secretion has thickened, the tear film evaporates too quickly, and the surface is exposed. Adding more water to a film that cannot hold water explains why artificial tears alone so often disappoint.",
      "## Symptoms that mislead",
      "Dry eye frequently presents as watering. When the surface is irritated, reflex tearing floods the eye with poor-quality tears that drain away immediately. Patients also report burning, grittiness, a foreign-body sensation, light sensitivity, and vision that blurs between blinks then clears.",
      "## What actually helps",
      "- Warm compresses at 40–45 °C for ten minutes daily, which liquefy hardened meibomian oil so it can express",
      "- Lid margin hygiene with a dedicated cleanser to clear debris and bacterial load",
      "- Preservative-free artificial tears — preservatives are themselves irritating with frequent use",
      "- Omega-3 supplementation, which improves the composition of the lipid layer over about three months",
      "- Deliberate complete blinking, since incomplete blinks leave the lower film unrenewed",
      "## In-clinic options",
      "For moderate to severe disease we can add punctal plugs to retain natural tears, intense pulsed light therapy for meibomian gland dysfunction, thermal pulsation to clear obstructed glands, or prescription anti-inflammatory drops such as ciclosporin when the surface has become inflamed. Untreated inflammation is self-perpetuating — it damages the glands, which worsens the dryness, which drives more inflammation.",
      "## When to seek assessment",
      "Persistent symptoms beyond a few weeks, vision that fluctuates, or discomfort that interferes with reading or driving deserve proper evaluation. Chronic dry eye is also a common reason for poor outcomes after cataract or laser surgery, which is why we treat the surface before we operate on anything.",
    ],
  },
  {
    slug: "childrens-eye-health",
    title: "Children's eye health: the window that closes",
    excerpt:
      "Visual development finishes around age eight. Conditions caught before then are usually correctable; after, often not.",
    category: "Children's eye health",
    date: "2026-03-14",
    readingTime: 6,
    accent: "from-[#e4e6d8] to-[#f7f3e7]",
    body: [
      "A child's visual system is not finished at birth. The connections between eye and visual cortex are refined by use through roughly the first eight years. If one eye sends a blurred or misaligned image during that window, the brain suppresses it and the pathway never fully develops — amblyopia, commonly called lazy eye.",
      "Treated at three or four, amblyopia usually resolves completely. Treated at ten, improvement is limited. Discovered at twenty, it is generally permanent. Nothing in ophthalmology is more time-sensitive.",
      "## Children rarely report poor vision",
      "A child with one weak eye has never experienced anything else and has no reason to think their sight is unusual. Screening exists precisely because self-report fails. Recommended examinations: at six months, at three years, before starting school, and every two years after.",
      "## Signs worth an appointment",
      "- An eye that drifts inward or outward, even occasionally after age four months",
      "- Head tilting or turning to look at things",
      "- Sitting very close to screens or holding books unusually near",
      "- Frequent eye rubbing, squinting or blinking",
      "- Complaints of headaches after reading or homework",
      "- A white or absent red reflex in flash photographs — this needs same-week assessment",
      "## Myopia is rising, and it can be slowed",
      "Short-sightedness in children has increased sharply worldwide. It is not merely inconvenient: high myopia raises lifetime risk of retinal detachment, glaucoma and macular disease. Two interventions have solid evidence — around two hours outdoors daily, and myopia-control treatment with low-dose atropine drops or specially designed spectacle and contact lenses, which can slow progression by roughly half.",
      "## Practical guidance for parents",
      "Encourage outdoor play, keep reading distance at about 30 cm, apply the 20-20-20 rule to tablets as well as computers, and ensure protective eyewear for racquet sports and workshop activities. Sports injuries remain a leading cause of childhood eye trauma and are almost entirely preventable.",
    ],
  },
  {
    slug: "laser-vision-correction-guide",
    title: "Laser vision correction: who it suits and who it does not",
    excerpt:
      "LASIK, PRK and SMILE achieve similar outcomes by different routes. The right procedure depends on your corneas, not the marketing.",
    category: "Vision protection",
    date: "2026-02-20",
    readingTime: 7,
    accent: "from-[#e0e4e6] to-[#f4f2ea]",
    body: [
      "All laser vision correction works on the same principle: reshaping the cornea so that light focuses precisely on the retina. Where the procedures differ is how the surgeon reaches the tissue being reshaped — and that difference determines recovery, comfort and suitability.",
      "## The three main options",
      "LASIK creates a thin hinged corneal flap, reshapes the tissue underneath with an excimer laser, and repositions the flap. Visual recovery is fast — most patients see well the next morning — with minimal discomfort.",
      "PRK removes the surface epithelium entirely and reshapes the cornea directly, leaving the epithelium to regenerate over several days. Recovery is slower and more uncomfortable, but there is no flap, which makes it the safer choice for thinner corneas and for people in contact sports or military service.",
      "SMILE uses a femtosecond laser to carve a small lenticule of tissue inside an intact cornea and removes it through a keyhole incision of 2–4 mm. Biomechanically it preserves more corneal strength and tends to cause less post-operative dryness.",
      "## Who is a good candidate",
      "- Aged 21 or over, with a prescription stable for at least twelve months",
      "- Adequate corneal thickness and regular corneal topography",
      "- Healthy corneal surface with well-controlled dry eye",
      "- Realistic expectations about night vision and reading glasses later in life",
      "## Who is not",
      "Keratoconus or suspicious topography, autoimmune disease affecting healing, uncontrolled diabetes, significant untreated dry eye, pregnancy or breastfeeding, and prescriptions still changing year to year. A responsible clinic turns down a meaningful proportion of people who ask — being declined is a sign the assessment was done properly.",
      "## What to expect honestly",
      "Over 95% of suitably selected patients reach 20/25 or better. Halos and glare at night are common in the first weeks and settle for nearly everyone. Dryness typically peaks at three months and resolves by six. And laser correction does not prevent presbyopia — most patients still need reading glasses in their mid-forties, regardless of how good their distance vision is.",
    ],
  },
];

export const getArticle = (slug: string) =>
  articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
