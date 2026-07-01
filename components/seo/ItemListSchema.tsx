type Item = {
  name: string;
  url: string;
  description?: string;
};

type ItemListSchemaProps = {
  name: string;
  description?: string;
  items: Item[];
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com";

export default function ItemListSchema({
  name,
  description,
  items,
}: ItemListSchemaProps) {
  const schema = {
    "@context": "https://schema.org",

    "@type": "ItemList",

    name,

    description,

    numberOfItems: items.length,

    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",

      position: index + 1,

      item: {
        "@type": "Service",

        name: item.name,

        description: item.description,

        url: `${siteUrl}${item.url}`,

        provider: {
          "@id": `${siteUrl}/#organization`,
        },
      },
    })),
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