const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",

  "@id": `${siteUrl}/#website`,

  url: siteUrl,

  name: "OptiVir Ads",

  alternateName: "OptiVir Ads Digital Marketing Agency",

  description:
    "Digital marketing agency in Kerala helping businesses grow through SEO, Google Ads, Meta Ads, social media marketing, website development, and branding.",

  inLanguage: "en-IN",

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

//   potentialAction: {
//     "@type": "SearchAction",
//     target: {
//       "@type": "EntryPoint",
//       urlTemplate: `${siteUrl}/search?q={search_term_string}`,
//     },
//     "query-input": "required name=search_term_string",
//   },
};

export default function WebsiteSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(websiteSchema),
      }}
    />
  );
}