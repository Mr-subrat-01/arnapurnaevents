import { config } from "@/lib/config";
import { getImageUrl } from "@/lib/images";

export default function JsonLd() {
  // WebSite schema for site name
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.arnapurnaevents.in/#website",
    name: "Arnapurna Events & Cater",
    alternateName: "AEC BBSR",
    url: "https://www.arnapurnaevents.in",
  };

  // LocalBusiness schema for business info
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EventPlanner"],
    "@id": "https://www.arnapurnaevents.in/#business",
    name: config.company.name,
    alternateName: "AEC BBSR",
    description: config.company.description,
    url: "https://www.arnapurnaevents.in",
    telephone: config.contact.phone.primary,
    email: config.contact.email.primary,
    foundingDate: config.company.foundedYear,
    image: getImageUrl("/og-image.png"),
    logo: getImageUrl("/logo.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: config.contact.address.line1,
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      postalCode: "751019",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "20.2961",
      longitude: "85.8245",
    },
    sameAs: [
      config.social.facebook,
      config.social.instagram,
      config.social.youtube,
      config.social.linkedin,
    ],
    openingHours: ["Mo-Fr 09:00-20:00", "Sa 10:00-18:00"],
    priceRange: "₹₹₹",
    areaServed: ["Bhubaneswar", "Odisha"],
  };

  return (
    <>
      {/* WebSite schema for site name */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      {/* LocalBusiness schema for business details */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
    </>
  );
}
