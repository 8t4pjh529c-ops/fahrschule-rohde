import { BRANCHES, SCHOOL_INFO } from "@/data/driving-school";

export function LocalBusinessJsonLd() {
  const branch = BRANCHES[0];
  const schema = {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    "@id": `https://${SCHOOL_INFO.website}/#${branch.id}`,
    name: branch.name,
    url: `https://${SCHOOL_INFO.website}`,
    telephone: "+49-173-3701144",
    email: SCHOOL_INFO.email,
    founder: {
      "@type": "Person",
      name: SCHOOL_INFO.owner,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.street,
      postalCode: branch.postalCode,
      addressLocality: branch.city,
      addressRegion: "Sachsen",
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.coordinates.lat,
      longitude: branch.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Wednesday"],
        opens: "17:00",
        closes: "20:00",
      },
    ],
    areaServed: ["Leipzig-Engelsdorf", "Leipzig", "Sachsen"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
