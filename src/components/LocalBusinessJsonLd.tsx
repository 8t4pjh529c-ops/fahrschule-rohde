import { BRANCHES, SCHOOL_INFO } from "@/data/driving-school";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": BRANCHES.map((branch) => {
      const isMonWed = branch.id === "friedrichsfehn";
      return {
        "@type": "DrivingSchool",
        "@id": `https://fahrschule-rohde.de/#${branch.id}`,
        name: `${SCHOOL_INFO.name} — ${branch.shortName}`,
        url: "https://fahrschule-rohde.de",
        telephone: "+49-4486-8334",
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
          addressRegion: "Niedersachsen",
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
            dayOfWeek: isMonWed
              ? ["Monday", "Wednesday"]
              : ["Tuesday", "Thursday"],
            opens: "17:00",
            closes: "20:30",
          },
        ],
        areaServed: ["Edewecht", "Friedrichsfehn", "Oldenburg", "Ammerland"],
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
