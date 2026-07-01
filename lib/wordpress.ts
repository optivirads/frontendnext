
//Refactored 
import type { Metadata } from "next";

type WordPressRenderedField = {
  rendered: string;
};

type WordPressFeaturedMedia = {
  source_url: string;
  alt_text?: string;
};

type YoastImage = {
  url?: string;
  width?: number;
  height?: number;
  alt?: string;
};

type YoastSeo = {
  title?: string;
  description?: string;
  canonical?: string;
  og_title?: string;
  og_description?: string;
  og_url?: string;
  og_type?: string;
  og_image?: YoastImage[];
  twitter_card?: "summary" | "summary_large_image";
  robots?: {
    index?: string;
    follow?: string;
  };
};

// export type WordPressPost = {
//   id: number;
//   slug: string;
//   title: WordPressRenderedField;
//   excerpt: WordPressRenderedField;
//   content: WordPressRenderedField;
//   yoast_head_json?: YoastSeo;
//   _embedded?: {
//     "wp:featuredmedia"?: WordPressFeaturedMedia[];
//   };
// };

export type WordPressPost = {
  id: number;
  slug: string;
  date?: string;
  modified?: string;
  title: WordPressRenderedField;
  excerpt: WordPressRenderedField;
  content: WordPressRenderedField;
  yoast_head_json?: YoastSeo;
  _embedded?: {
    "wp:featuredmedia"?: WordPressFeaturedMedia[];
  };
};

export type WordPressPage = {
  id: number;
  slug: string;
  title: WordPressRenderedField;
  content: WordPressRenderedField;
  yoast_head_json?: YoastSeo;
};

type SeoSource = WordPressPage | WordPressPost | null;

const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL?.replace(/\/$/, "");
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.optivirads.com";

if (!WORDPRESS_API_URL) {
  throw new Error("WORDPRESS_API_URL is not set in .env.local");
}

function cleanText(value?: string): string {
  if (!value) return "";

  return value
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, "-")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

async function wpFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${WORDPRESS_API_URL}${path}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`WordPress fetch failed: ${path}`);
  }

  return response.json();
}

export async function getPosts(): Promise<WordPressPost[]> {
  return wpFetch<WordPressPost[]>("/posts?_embed&per_page=100");
}

export async function getPageBySlug(
  slug: string
): Promise<WordPressPage | null> {
  const pages = await wpFetch<WordPressPage[]>(
    `/pages?slug=${encodeURIComponent(slug)}&_embed`
  );

  return pages[0] ?? null;
}

export async function getPostBySlug(
  slug: string
): Promise<WordPressPost | null> {
  const posts = await wpFetch<WordPressPost[]>(
    `/posts?slug=${encodeURIComponent(slug)}&_embed`
  );

  return posts[0] ?? null;
}

export function buildSeoMetadata(
  item: SeoSource,
  path: string,
  fallbackTitle = "OptiVir Ads",
  fallbackDescription = "Digital marketing agency helping businesses grow through SEO, paid ads, social media, and digital strategy."
): Metadata {
  const seo = item?.yoast_head_json;

  // const title = cleanText(
  //   seo?.title || item?.title?.rendered || fallbackTitle
  // );
  const title =
  cleanText(seo?.title?.trim()) ||
  cleanText(item?.title?.rendered?.trim()) ||
  fallbackTitle;

  // const description = cleanText(
  //   seo?.description ||
  //     ("excerpt" in (item ?? {}) ? (item as WordPressPost).excerpt?.rendered : "") ||
  //     fallbackDescription
  // );
  const description =
  cleanText(seo?.description?.trim()) ||
  cleanText(
    "excerpt" in (item ?? {})
      ? (item as WordPressPost).excerpt?.rendered?.trim()
      : ""
  ) ||
  fallbackDescription;

  // const canonical = seo?.canonical || `${SITE_URL}${path}`;
  const canonical = new URL(path, SITE_URL).toString();
  const ogImage = seo?.og_image?.[0];

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: cleanText(seo?.og_title || title),
      description: cleanText(seo?.og_description || description),
      url: canonical,
      siteName: "OptiVir Ads",
      type: seo?.og_type === "article" ? "article" : "website",
      images: ogImage?.url
        ? [
            {
              url: ogImage.url,
              width: ogImage.width,
              height: ogImage.height,
              alt: ogImage.alt || title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: seo?.twitter_card || (ogImage?.url ? "summary_large_image" : "summary"),
      title,
      description,
      images: ogImage?.url ? [ogImage.url] : undefined,
    },
    robots: {
      index: seo?.robots?.index !== "noindex",
      follow: seo?.robots?.follow !== "nofollow",
    },
  };
}