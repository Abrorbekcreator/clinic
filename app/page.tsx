import { site } from "@/lib/site";
import { faqs } from "@/lib/faq";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyChooseMe } from "@/components/sections/WhyChooseMe";
import { Testimonials } from "@/components/sections/Testimonials";
import { Booking } from "@/components/sections/Booking";
import { Faq } from "@/components/sections/Faq";
import { Journal } from "@/components/sections/Journal";
import { Contact } from "@/components/sections/Contact";
import { Divider } from "@/components/ui/Primitives";

/** Rich results for the practice, the doctor and the FAQ block. */
function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${site.url}/#clinic`,
        name: site.clinic.name,
        url: site.url,
        description: `Private ophthalmology practice led by ${site.doctor.name}, ${site.doctor.credentials}.`,
        medicalSpecialty: "Ophthalmic",
        telephone: site.contact.phone,
        email: site.contact.email,
        priceRange: "$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.contact.address.street,
          addressLocality: site.contact.address.city,
          addressRegion: site.contact.address.region,
          postalCode: site.contact.address.postalCode,
          addressCountry: site.contact.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.contact.geo.lat,
          longitude: site.contact.geo.lng,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday"],
            opens: "10:00",
            closes: "16:00",
          },
        ],
        sameAs: [site.contact.telegramHref, site.contact.instagramHref],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "860",
          bestRating: "5",
        },
        availableService: [
          "Complete eye examination",
          "Cataract treatment",
          "Glaucoma treatment",
          "Laser vision correction",
          "Children's eye care",
          "Retina examination",
          "Contact lenses",
          "Emergency eye care",
        ].map((name) => ({ "@type": "MedicalProcedure", name })),
      },
      {
        "@type": "Physician",
        "@id": `${site.url}/#doctor`,
        name: site.doctor.name,
        honorificSuffix: site.doctor.credentials,
        jobTitle: site.doctor.title,
        medicalSpecialty: "Ophthalmic",
        worksFor: { "@id": `${site.url}/#clinic` },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Divider />
      <About />
      <Services />
      <WhyChooseMe />
      <Testimonials />
      <Booking />
      <Faq />
      <Journal />
      <Contact />
    </>
  );
}
