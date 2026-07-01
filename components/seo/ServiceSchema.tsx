type ServiceSchemaProps = {
  name: string;
  description: string;
  url: string;
  image?: string;
  serviceType?: string;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com";

const defaultImage = `${siteUrl}/logo-horizontal.png`;

export default function ServiceSchema({
  name,
  description,
  url,
  image,
  serviceType,
}: ServiceSchemaProps) {
  const serviceUrl = `${siteUrl}${url}`;

  const schema = {
    "@context": "https://schema.org",

    "@type": "Service",

    "@id": `${serviceUrl}#service`,

    name,

    description,

    url: serviceUrl,

    image: image || defaultImage,

    serviceType: serviceType || name,

    provider: {
      "@id": `${siteUrl}/#organization`,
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
    ],

    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl,
    },

    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}