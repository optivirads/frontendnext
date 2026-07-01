const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${siteUrl}/#organization`,

  name: "OptiVir Ads",

  url: siteUrl,

  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/logo-horizontal.png`,
  },

  image: `${siteUrl}/logo-horizontal.png`,

  description:
    "OptiVir Ads is a digital marketing agency in Kerala helping businesses grow through SEO, Google Ads, Meta Ads, website development, branding, social media marketing, and digital strategy.",

  email: "services@optivirads.com",

  telephone: "+919995037109",

  priceRange: "₹₹",

  foundingDate: "2025", // Change if different

  address: {
    "@type": "PostalAddress",
    addressLocality: "Kannur",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },

  areaServed: [
    {
      "@type": "State",
      name: "Kerala",
    },
    {
      "@type": "Country",
      name: "India",
    },
    {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    {
      "@type": "Country",
      name: "Qatar",
    },
  ],

  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+919995037109",
    email: "services@optivirads.com",
    availableLanguage: ["English", "Malayalam"],
  },

  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  ],

  sameAs: [
    "https://www.instagram.com/optivirads",
    "https://www.facebook.com/optivirads",
    "linkedin.com/company/optivirads/"
  ],
};

export default function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema),
      }}
    />
  );
}