import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  buildSeoMetadata,
  getPostBySlug,
  getPosts,
} from "@/lib/wordpress";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

type RelatedPost = Awaited<ReturnType<typeof getPosts>>[number];

function decodeHtml(value: string): string {
  return value
    .replace(/&amp;#8220;/g, "“")
    .replace(/&amp;#8221;/g, "”")
    .replace(/&amp;#8216;/g, "‘")
    .replace(/&amp;#8217;/g, "’")
    .replace(/&amp;#8211;/g, "–")
    .replace(/&amp;#8212;/g, "—")
    .replace(/&amp;hellip;/g, "…")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8217;/g, "’")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&hellip;/g, "…")
    .replace(/\[&hellip;\]/g, "")
    .replace(/\[…\]/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .trim();
}

function normalizeWordPressHtml(html: string): string {
  return decodeHtml(html)
    .replace(/\[&hellip;\]/g, "")
    .replace(/\[…\]/g, "")
    .replace(/\s+<\/p>/g, "</p>");
}

function stripHtml(html: string): string {
  return decodeHtml(html.replace(/<[^>]*>/g, "").replace(/\s+/g, " "));
}

function slugify(text: string): string {
  return stripHtml(text)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function calculateReadingTime(html: string): number {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function formatDate(date?: string): string {
  if (!date) return "Recently published";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function enhanceContentWithToc(html: string): {
  html: string;
  toc: TocItem[];
} {
  const usedIds = new Map<string, number>();
  const toc: TocItem[] = [];

  const enhancedHtml = html.replace(
    /<h([2-3])([^>]*)>(.*?)<\/h\1>/gi,
    (match, level, attributes, content) => {
      const text = stripHtml(content);
      const baseId = slugify(text);

      if (!baseId) return match;

      const count = usedIds.get(baseId) || 0;
      usedIds.set(baseId, count + 1);

      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

      toc.push({
        id,
        text,
        level: Number(level) as 2 | 3,
      });

      const hasId = /id=["'][^"']+["']/.test(attributes);

      if (hasId) return match;

      return `<h${level}${attributes} id="${id}">${content}</h${level}>`;
    }
  );

  return {
    html: enhancedHtml,
    toc,
  };
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return buildSeoMetadata(
    post,
    `/blog/${slug}`,
    "Blog Post | OptiVir Ads",
    "Read digital marketing insights from OptiVir Ads."
  );
}

export async function generateStaticParams() {
  try {
    const posts = await getPosts();

    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch {
    return [];
  }
}

export const revalidate = 60;

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const cleanTitle = stripHtml(post.title.rendered);
  const cleanContent = normalizeWordPressHtml(post.content.rendered);

  const relatedPosts: RelatedPost[] = await getPosts()
    .then((allPosts) =>
      allPosts.filter((item) => item.slug !== post.slug).slice(0, 3)
    )
    .catch(() => []);

  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const featuredAlt =
    post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text || cleanTitle;

  const readingTime = calculateReadingTime(cleanContent);
  const publishedDate = formatDate(post.date);

  const { html: enhancedContent, toc } = enhanceContentWithToc(cleanContent);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cleanTitle,
    image: featuredImage ? [featuredImage] : undefined,
    datePublished: post.date,
    dateModified: post.modified || post.date,
    author: {
      "@type": "Organization",
      name: "OptiVir Ads",
    },
    publisher: {
      "@type": "Organization",
      name: "OptiVir Ads",
      logo: {
        "@type": "ImageObject",
        url: "https://www.optivirads.com/logo-horizontal.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.optivirads.com/blog/${post.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.optivirads.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.optivirads.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cleanTitle,
        item: `https://www.optivirads.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <main className="bg-[#f5f3f8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <section className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm font-semibold text-[var(--brand-primary)] transition hover:text-[var(--brand-muted)]"
        >
          ← Back to blog
        </Link>

        <header className="mt-8 rounded-[2rem] bg-white p-7 shadow-sm md:p-10 lg:p-12">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-sm font-medium text-slate-500">
            <span>OptiVir Ads</span>
            <span>•</span>
            <span>{publishedDate}</span>
            <span>•</span>
            <span>{readingTime} min read</span>
          </div>

          <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-[36px] lg:text-[42px]">
            {cleanTitle}
          </h1>
        </header>

        {featuredImage ? (
          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-[2rem] shadow-sm">
            <img
              src={featuredImage}
              alt={featuredAlt}
              className="h-auto w-full object-cover"
            />
          </div>
        ) : null}
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 pb-16 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          {toc.length > 0 ? (
            <div className="sticky top-28 rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-primary)]">
                In this article
              </p>

              <nav className="mt-4 space-y-3">
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block text-sm leading-6 text-slate-600 transition hover:text-[var(--brand-primary)] ${
                      item.level === 3 ? "pl-4" : "font-semibold"
                    }`}
                  >
                    {item.text}
                  </a>
                ))}
              </nav>
            </div>
          ) : null}
        </aside>

        <article className="min-w-0">
          <div className="rounded-[2rem] bg-white p-7 shadow-sm md:p-10">
            <div
              className="wp-content"
              dangerouslySetInnerHTML={{ __html: enhancedContent }}
            />
          </div>

          <div className="mt-8 rounded-[2rem] bg-[var(--brand-primary)] p-7 text-white shadow-sm md:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Need help applying this?
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
              Turn this strategy into real business growth.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">
              OptiVir Ads helps local businesses grow through SEO, Meta Ads,
              Google Ads, content strategy, and local search optimisation.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-[var(--brand-primary)] transition hover:bg-white/90"
            >
              Get a free consultation
            </Link>
          </div>

          {relatedPosts.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 md:text-3xl">
                More insights
              </h2>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {relatedPosts.map((relatedPost) => {
                  const relatedTitle = stripHtml(relatedPost.title.rendered);

                  const relatedImage =
                    relatedPost._embedded?.["wp:featuredmedia"]?.[0]
                      ?.source_url;

                  const relatedAlt =
                    relatedPost._embedded?.["wp:featuredmedia"]?.[0]
                      ?.alt_text || relatedTitle;

                  return (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.slug}`}
                      className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      {relatedImage ? (
                        <img
                          src={relatedImage}
                          alt={relatedAlt}
                          className="h-40 w-full object-cover"
                        />
                      ) : (
                        <div className="h-40 bg-slate-100" />
                      )}

                      <div className="p-5">
                        <h3 className="line-clamp-2 text-base font-bold leading-snug text-slate-950">
                          {relatedTitle}
                        </h3>

                        <p className="mt-4 text-sm font-semibold text-[var(--brand-primary)]">
                          Read article →
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ) : null}
        </article>
      </section>
    </main>
  );
}