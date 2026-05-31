import Link from "next/link";
import type { Metadata } from "next";
import {
  buildSeoMetadata,
  getPageBySlug,
  getPosts,
} from "@/lib/wordpress";

export const revalidate = 60;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug("blog");

  const metadata = buildSeoMetadata(
    page,
    "/blog",
    "Digital Marketing Blog Kerala | SEO, Ads & Social Media Tips",
    "Read practical digital marketing guides for Kerala businesses covering SEO, Google Ads, Meta Ads, social media marketing, local SEO, and business growth."
  );

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: "/blog",
    },
  };
}

const topicLinks = [
  {
    label: "SEO",
    href: "/services",
  },
  {
    label: "Google Ads",
    href: "/services",
  },
  {
    label: "Meta Ads",
    href: "/services",
  },
  {
    label: "Social Media",
    href: "/services",
  },
  {
    label: "Local Business Growth",
    href: "/services",
  },
];

function decodeHtmlEntities(text: string): string {
  const entities: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
    hellip: "…",
    rsquo: "’",
    lsquo: "‘",
    rdquo: "”",
    ldquo: "“",
    ndash: "–",
    mdash: "—",
  };

  return text
    .replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (_, entity: string) => {
      if (entity.startsWith("#x")) {
        return String.fromCharCode(parseInt(entity.slice(2), 16));
      }

      if (entity.startsWith("#")) {
        return String.fromCharCode(parseInt(entity.slice(1), 10));
      }

      return entities[entity] || "";
    })
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, " "));
}

function truncateText(text: string, maxLength = 155): string {
  if (text.length <= maxLength) return text;

  return `${text.slice(0, maxLength).trim()}…`;
}

export default async function BlogPage() {
  let posts: Awaited<ReturnType<typeof getPosts>> = [];

  try {
    posts = await getPosts();
  } catch {
    return (
      <main className="bg-[#f5f3f8]">
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-2xl ov-pop-up">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">
              Digital Marketing Blog
            </p>

            <h1 className="mt-3 text-4xl font-bold text-slate-900">
              Digital marketing guides for Kerala businesses
            </h1>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              We could not load the latest SEO, Google Ads, Meta Ads, and
              social media marketing guides right now. Please try again later.
            </p>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Contact OptiVir Ads
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Digital Marketing Blog Kerala",
    description:
      "Practical digital marketing guides for Kerala businesses covering SEO, Google Ads, Meta Ads, social media marketing, local SEO, and business growth.",
    url: `${siteUrl}/blog`,
    publisher: {
      "@type": "Organization",
      name: "OptiVir Ads",
      url: siteUrl,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${siteUrl}/blog`,
        },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.slice(0, 20).map((post, index) => {
        const title = stripHtml(post.title.rendered);

        return {
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/blog/${post.slug}`,
          name: title,
        };
      }),
    },
  };

  return (
    <main className="bg-[#f5f3f8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogJsonLd),
        }}
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 text-sm text-slate-500 ov-pop-up"
        >
          <Link href="/" className="transition hover:text-slate-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-slate-700">Blog</span>
        </nav>

        <div className="max-w-3xl ov-pop-up">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">
            Digital Marketing Blog
          </p>

          <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Practical digital marketing guides for Kerala businesses
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Read clear, useful guides on SEO, Google Ads, Meta Ads, social media
            marketing, Google Business Profile optimisation, local SEO, and
            small business growth. Built for business owners who want better
            visibility, enquiries, and results.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {topicLinks.map((topic) => (
              <Link
                key={topic.label}
                href={topic.href}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-teal-600 hover:text-teal-700"
              >
                {topic.label}
              </Link>
            ))}
          </div>
        </div>

        <section
          aria-labelledby="latest-blog-posts"
          className="mt-12"
        >
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ov-swipe-up">
            <div>
              <h2
                id="latest-blog-posts"
                className="text-2xl font-bold text-slate-900"
              >
                Latest digital marketing articles
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                Learn how to improve search visibility, run better ads, create
                stronger content, and grow your local business online.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition hover:bg-slate-50"
            >
              Explore digital marketing services
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 shadow-sm ov-card-in ov-delay-1">
              <p className="text-slate-600">
                No blog posts found yet. New SEO, ads, and digital marketing
                guides for Kerala businesses will be added soon.
              </p>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Get a free consultation
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {posts.map((post, index) => {
                const title = stripHtml(post.title.rendered);
                const excerpt = truncateText(stripHtml(post.excerpt.rendered));

                const featuredImage =
                  post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

                const featuredAlt =
                  post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
                  `${title} - digital marketing guide by OptiVir Ads`;

                const delayClass =
                  index % 4 === 0
                    ? "ov-delay-1"
                    : index % 4 === 1
                      ? "ov-delay-2"
                      : index % 4 === 2
                        ? "ov-delay-3"
                        : "ov-delay-4";

                return (
                  <article
                    key={post.id}
                    className={`flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md ov-card-in ${delayClass}`}
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      aria-label={`Read ${title}`}
                      className="block"
                    >
                      {featuredImage ? (
                        <img
                          src={featuredImage}
                          alt={featuredAlt}
                          className="h-56 w-full object-cover"
                          loading={index < 4 ? "eager" : "lazy"}
                        />
                      ) : (
                        <div className="flex h-56 items-center justify-center bg-slate-100 px-6 text-center text-sm text-slate-500">
                          Digital marketing guide by OptiVir Ads
                        </div>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                        Digital Marketing Guide
                      </p>

                      <h2 className="line-clamp-2 text-xl font-semibold leading-snug text-slate-900">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition hover:text-teal-700"
                        >
                          {title}
                        </Link>
                      </h2>

                      <p className="mt-4 flex-1 text-sm leading-7 text-slate-600 line-clamp-4">
                        {excerpt}
                      </p>

                      <div className="mt-6">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
                        >
                          Read the guide
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="mt-16 rounded-[32px] bg-slate-900 px-6 py-10 text-white shadow-sm sm:px-10 ov-card-in ov-delay-1">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-300">
                Need help applying these ideas?
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight">
                Turn SEO, ads, and content into a practical growth system.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                OptiVir Ads helps Kerala businesses improve search visibility,
                generate enquiries, and build stronger digital credibility
                through SEO, Google Ads, Meta Ads, and social media marketing.
              </p>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
              >
                Get a free consultation
              </Link>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}