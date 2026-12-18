import { address, email, phoneLink, services } from "./data/siteData.js";

export const origin = (
  import.meta.env.VITE_SITE_URL || "https://daynighteldercare.in"
).replace(/\/+$/, "");
export const pages = {
  "/": [
    "Home Nursing & Elder Care in Lucknow | DayNight ElderCare",
    "Trusted home nursing and elderly care in Lucknow. DayNight ElderCare provides compassionate patient support and professional healthcare services at home.",
  ],
  "/about": [
    "About DayNight ElderCare | Home Healthcare in Lucknow",
    "Learn about DayNight ElderCare and our commitment to supporting seniors, patients recovering at home and families with compassionate home healthcare in Lucknow.",
  ],
  "/services": [
    "Home Nursing, Physiotherapy & Doctor Visits in Lucknow",
    "Explore home healthcare services in Lucknow, including nursing care, elderly care, baby care, injections, physiotherapy, doctor visits, ECG and X-ray services.",
  ],
  "/gallery": [
    "Home Nursing & Elder Care Gallery | DayNight ElderCare",
    "Explore DayNight ElderCare's gallery featuring home nursing, patient care, elderly support and our healthcare team serving families in Lucknow.",
  ],
  "/contact": [
    "Contact DayNight ElderCare | Home Care in Lucknow",
    "Contact DayNight ElderCare at +91 9935963221 for home nursing and elderly care in Lucknow. Enquire about home visits and healthcare support near Medanta Hospital.",
  ],
};

export default function Seo({ path }) {
  const page = pages[path];
  if (!page)
    return (
      <>
        <title>Page not found | DayNight ElderCare</title>
        <meta name="robots" content="noindex" />
      </>
    );
  const [title, description] = page;
  const url = origin + path;
  const image = origin + "/site/services/nursing-care.jpg";
  const business = {
    "@type": "LocalBusiness",
    "@id": origin + "/#business",
    name: "DayNight ElderCare",
    url: origin + "/",
    telephone: phoneLink,
    email,
    logo: origin + "/site/logo.png",
    image,
    areaServed: "Lucknow",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.replace(/^Add-\s*| Lucknow$/g, ""),
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    ...(path === "/services" && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Home care services in Lucknow",
        itemListElement: services.map(({ name, text }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            description: text,
            areaServed: "Lucknow",
          },
        })),
      },
    }),
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "WebSite",
        "@id": origin + "/#website",
        url: origin + "/",
        name: business.name,
        publisher: { "@id": business["@id"] },
      },
      {
        "@type":
          {
            "/about": "AboutPage",
            "/contact": "ContactPage",
            "/gallery": "ImageGallery",
          }[path] || "WebPage",
        url,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": origin + "/#website" },
      },
    ],
  };
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
        }}
      />
    </>
  );
}
