type BlogPostingSchemaProps = {
  title: string;
  description: string;
  slug: string;
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
  author?: string;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com";

const defaultImage = `${siteUrl}/logo-horizontal.png`;

export default function BlogPostingSchema({
  title,
  description,
  slug,
  publishedTime,
  modifiedTime,
  image,
  author = "OptiVir Ads",
}: BlogPostingSchemaProps) {
  const articleUrl = `${siteUrl}/blog/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",

    "@id": `${articleUrl}#article`,

    headline: title,

    description,

    url: articleUrl,

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },

    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },

    image: {
      "@type": "ImageObject",
      url: image || defaultImage,
    },

    author: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: author,
    },

    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "OptiVir Ads",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo-horizontal.png`,
      },
    },

    datePublished: publishedTime,

    dateModified: modifiedTime ?? publishedTime,

    inLanguage: "en-IN",

    isAccessibleForFree: true,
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