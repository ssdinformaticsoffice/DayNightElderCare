import { address, email, phoneLink, services } from "./data/siteData.js";

export const origin = (
  import.meta.env.VITE_SITE_URL || "https://daynighteldercare.in"
).replace(/\/+$/, "");
export const pages = {
  "/": [
    "Elder Care & Home Nursing in Lucknow | DayNight ElderCare",
    "Arrange home nursing, elder care and patient support in Lucknow. Explore care options for your family and contact DayNight ElderCare to plan a home visit.",
  ],
  "/about": [
    "About DayNight ElderCare | Home Care in Lucknow",
    "Learn how DayNight ElderCare supports older adults, patients recovering at home and their families with nursing and personal care in Lucknow.",
  ],
  "/services": [
    "Home Nursing, Physiotherapy & Doctor Visits in Lucknow",
    "Explore home care services in Lucknow, including patient care, baby care, injections, physiotherapy, doctor visits, ECG and X-ray appointments.",
  ],
  "/gallery": [
    "Home Nursing & Elder Care Gallery | DayNight ElderCare",
    "Browse photos from DayNight ElderCare in Lucknow, including bedside support, patient care and the team behind our home nursing services.",
  ],
  "/contact": [
    "Contact DayNight ElderCare | Home Care in Lucknow",
    "Call +91 9935963221 or send an enquiry about home nursing and elder care in Lucknow. Find our office near Medanta Hospital on Hariharpur Power House Road.",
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
