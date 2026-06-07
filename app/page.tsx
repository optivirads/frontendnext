import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Mail, MessageSquare, Share2 } from "lucide-react";

import { buildSeoMetadata, getPageBySlug } from "@/lib/wordpress";

type ClientLogo = {
  id: number;
  name: string;
  logoUrl: string;
  logoAlt: string;
};

type WordPressClient = {
  id: number;
  title?: {
    rendered?: string;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
      media_details?: {
        sizes?: {
          full?: {
            source_url?: string;
          };
          medium?: {
            source_url?: string;
          };
          thumbnail?: {
            source_url?: string;
          };
        };
      };
    }>;
  };
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com";

function getWordPressBaseUrl() {
  const rawUrl =
    process.env.WORDPRESS_URL ||
    process.env.WORDPRESS_API_URL ||
    process.env.NEXT_PUBLIC_WORDPRESS_URL ||
    process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
    "https://cms.optivirads.com";

  return rawUrl
    .replace(/\/wp-json\/wp\/v2\/?$/, "")
    .replace(/\/$/, "");
}

function stripHtmlText(value: string): string {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

async function getClientLogos(): Promise<ClientLogo[]> {
  const wordpressUrl = getWordPressBaseUrl();

  try {
    const res = await fetch(
      `${wordpressUrl}/wp-json/wp/v2/clients?status=publish&per_page=50&_embed`,
      {
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      console.error("Clients API failed:", res.status, res.statusText);
      return [];
    }

    const clients = (await res.json()) as WordPressClient[];

    return clients
      .map((client) => {
        const name = stripHtmlText(client.title?.rendered || "Client");
        const media = client._embedded?.["wp:featuredmedia"]?.[0];

        const logoUrl =
          media?.source_url ||
          media?.media_details?.sizes?.full?.source_url ||
          media?.media_details?.sizes?.medium?.source_url ||
          media?.media_details?.sizes?.thumbnail?.source_url ||
          "";

        return {
          id: client.id,
          name,
          logoUrl,
          logoAlt: media?.alt_text || `${name} logo`,
        };
      })
      .filter((client) => client.logoUrl);
  } catch (error) {
    console.error("Client logo fetch error:", error);
    return [];
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug("home");

  const metadata = buildSeoMetadata(
    page,
    "/",
    "Digital Marketing Agency in Kerala for Small Businesses | OptiVir Ads",
    "OptiVir Ads helps small businesses in Kerala grow with SEO, Google Ads, Meta Ads, social media marketing, local SEO, and digital strategy."
  );

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: "/",
    },
  };
}

const visionPoints = [
  {
    title: "Local Search Visibility",
    text: "We help small businesses in Kerala get discovered on Google through local SEO, content structure, and stronger online visibility.",
    icon: "⌕",
  },
  {
    title: "Lead-Focused Ads",
    text: "We plan Google Ads and Meta Ads around enquiries, conversions, and business growth — not just impressions or reach.",
    icon: "◔",
  },
  {
    title: "Trust-Building Content",
    text: "We create content and messaging that makes your business look credible, professional, and easy for customers to choose.",
    icon: "✦",
  },
];

const storyCards = [
  {
    title: "Built for Small Businesses",
    text: "We create digital marketing strategies for salons, clinics, cafés, shops, local service providers, startups, and growing small businesses.",
    icon: "◉",
  },
  {
    title: "Clear Growth Strategy",
    text: "Every SEO, Google Ads, Meta Ads, and social media campaign starts with your goals, audience, offer, location, and current online presence.",
    icon: "◫",
  },
  {
    title: "Results That Matter",
    text: "We focus on search visibility, qualified leads, enquiry quality, brand trust, and measurable digital growth instead of vanity metrics.",
    icon: "◇",
  },
];

const services = [
  { label: "SEO Services", href: "/services" },
  { label: "Google Ads", href: "/services" },
  { label: "Meta Ads", href: "/services" },
  { label: "Social Media Marketing", href: "/services" },
];

const company = [
  { label: "About OptiVir Ads", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Digital Marketing Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export default async function HomePage() {
  const clientLogos = await getClientLogos();

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "OptiVir Ads",
    url: siteUrl,
    description:
      "OptiVir Ads is a digital marketing agency in Kerala helping small businesses grow through SEO, Google Ads, Meta Ads, social media marketing, and digital strategy.",
    areaServed: ["Kerala", "Kannur", "India", "UAE", "Qatar", "GCC"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kannur",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    serviceType: [
      "SEO Services",
      "Google Ads",
      "Meta Ads",
      "Social Media Marketing",
      "Digital Marketing Strategy",
      "Local SEO",
    ],
    sameAs: ["https://www.instagram.com/optivirads"],
  };

  return (
    <main className="bg-[#f6f4f8] text-[#041b57]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd),
        }}
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-6 lg:px-8 xl:pt-12">
        <div className="grid items-center gap-12 xl:grid-cols-[1fr_1.05fr]">
          <div className="max-w-2xl ov-pop-up">
            <p className="inline-flex rounded-full bg-[#8ee4ea] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0b7280]">
              Digital Marketing Agency in Kerala
            </p>

            <h1 className="mt-6 text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-[#001b63] sm:text-5xl lg:text-6xl xl:text-7xl">
              Helping small <br />
              businesses grow <br />
              with{" "}
              <span className="text-[#0c7f8c]">
                SEO, ads <br />
                and strategy.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#33456f] sm:text-lg">
              OptiVir Ads helps small businesses in Kerala build stronger online
              visibility, generate better enquiries, and grow through SEO,
              Google Ads, Meta Ads, social media marketing, local SEO, and clear
              digital strategy.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#001b63] px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,27,99,0.18)] transition hover:bg-[#001552]"
              >
                Get a Free Marketing Consultation
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border border-[#b9c1d1] bg-white px-7 py-4 text-sm font-semibold text-[#001b63] transition hover:bg-slate-50"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px] xl:justify-self-end ov-pop-up ov-delay-1">
            <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              <img
                src="https://i.pinimg.com/1200x/f5/98/96/f598969842aaa87a62844e9fb6ca10d5.jpg"
                alt="Digital marketing strategy discussion for small businesses in Kerala"
                className="h-[360px] w-full object-cover sm:h-[460px] xl:h-[620px]"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            <div className="absolute -bottom-6 left-4 rounded-[22px] border border-[#0c7f8c] bg-white px-6 py-5 shadow-[0_14px_30px_rgba(15,23,42,0.14)] sm:left-6">
              <p className="text-4xl font-bold text-[#001b63]">Local</p>
              <p className="mt-2 text-sm leading-6 text-[#33456f]">
                Digital strategies <br />
                built for small brands.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/70 py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8 ov-swipe-up ov-delay-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#0c7f8c]">
            Our Approach
          </p>

          <blockquote className="mx-auto mt-6 max-w-4xl text-3xl font-semibold italic leading-tight tracking-[-0.03em] text-[#001b63] sm:text-4xl lg:text-5xl">
            “We turn digital marketing into a clear growth system for small
            businesses.”
          </blockquote>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#33456f]">
            Small businesses do not need confusing marketing jargon. They need
            visibility, trust, enquiries, and a digital strategy that connects
            SEO, ads, content, and social media into real business growth.
          </p>

          <div className="mt-8 flex items-center justify-center gap-2">
            <span className="h-[3px] w-12 rounded-full bg-[#0c7f8c]" />
            <span className="h-[3px] w-4 rounded-full bg-[#c8cedb]" />
            <span className="h-[3px] w-4 rounded-full bg-[#c8cedb]" />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-14 xl:grid-cols-[0.86fr_1.14fr] xl:items-start">
            <div className="max-w-xl ov-swipe-up">
              <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] text-[#001b63] sm:text-5xl">
                Marketing built around how customers search, compare, and buy.
              </h2>

              <p className="mt-6 text-lg leading-9 text-[#33456f]">
                Whether customers find you through Google, Instagram, referrals,
                maps, or local search, your business needs to look credible
                everywhere. We help you improve visibility, build trust, and
                convert attention into real enquiries.
              </p>

              <div className="mt-10 space-y-6">
                {visionPoints.map((point, index) => (
                  <div
                    key={point.title}
                    className={`flex items-start gap-4 ov-card-in ov-delay-${
                      index + 1
                    }`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-[#0c7f8c] shadow-sm">
                      {point.icon}
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-[#001b63]">
                        {point.title}
                      </h3>

                      <p className="mt-1 text-base leading-7 text-[#33456f]">
                        {point.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
              <div className="ov-card-in ov-delay-1">
                <div className="flex h-full min-h-[260px] rounded-[28px] bg-[#ece9f0] p-8 shadow-sm">
                  <div className="flex h-full flex-col justify-end">
                    <p className="text-5xl font-bold text-[#001b63]">SEO</p>
                    <p className="mt-3 text-base text-[#33456f]">
                      Local search visibility that compounds over time
                    </p>
                  </div>
                </div>
              </div>

              <div className="ov-card-in ov-delay-2">
                <div className="flex h-full min-h-[260px] rounded-[28px] bg-[#8ee4ea] p-8 shadow-sm">
                  <div>
                    <p className="text-2xl font-semibold text-[#0c7f8c]">↗</p>
                    <p className="mt-14 max-w-[240px] text-3xl font-medium leading-tight tracking-[-0.03em] text-[#0b7280]">
                      Meta and Google Ads focused on leads and enquiries.
                    </p>
                  </div>
                </div>
              </div>

              <div className="ov-card-in ov-delay-3">
                <div className="relative h-full min-h-[260px] overflow-hidden rounded-[28px] bg-[#21386d] shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1400&auto=format&fit=crop"
                    alt="Digital marketing workspace for SEO content strategy and social media planning"
                    className="h-full w-full object-cover opacity-45"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-[#21386d]/35" />
                  <div className="absolute inset-0 p-8">
                    <p className="max-w-[220px] text-4xl font-semibold leading-tight tracking-[-0.03em] text-white">
                      Content and messaging that build trust before the sale.
                    </p>
                  </div>
                </div>
              </div>

              <div className="ov-card-in ov-delay-4">
                <div className="flex h-full min-h-[260px] rounded-[28px] bg-[#ece9f0] p-8 shadow-sm">
                  <div>
                    <p className="text-5xl font-bold text-[#001b63]">360°</p>
                    <p className="mt-3 text-base text-[#33456f]">
                      Digital support across SEO, ads, content, and social media
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/55 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between ov-swipe-up">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] text-[#001b63] sm:text-5xl">
                Why small businesses choose OptiVir Ads for digital marketing.
              </h2>

              <p className="mt-6 text-lg leading-9 text-[#33456f]">
                Small businesses need digital marketing that is clear,
                affordable, and focused on real growth. We help local brands
                improve Google visibility, generate better enquiries, run
                smarter Meta and Google Ads, and build a stronger online
                presence without confusing jargon.
              </p>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-[#b9c1d1] bg-transparent px-7 py-4 text-sm font-semibold text-[#001b63] transition hover:bg-white"
              >
                Get a Free Digital Marketing Consultation
              </Link>
            </div>
          </div>

          <div className="mt-12 grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
            {storyCards.map((card, index) => (
              <div
                key={card.title}
                className={`ov-card-in ov-delay-${index + 1}`}
              >
                <div className="flex h-full min-h-[300px] flex-col rounded-[28px] bg-white p-8 shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ece9f0] text-xl text-[#001b63]">
                    {card.icon}
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold text-[#001b63]">
                    {card.title}
                  </h3>

                  <p className="mt-4 text-base leading-8 text-[#33456f]">
                    {card.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientsSection clients={clientLogos} />

      <section className="px-5 pb-24 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[36px] bg-[#001b63] px-8 py-16 text-center text-white shadow-[0_16px_40px_rgba(0,27,99,0.18)] sm:px-12 sm:py-20 ov-card-in ov-delay-1">
          <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Ready to grow your small business online with a clear digital
            strategy?
          </h2>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#12d4da] px-8 py-4 text-sm font-semibold text-[#001b63] transition hover:bg-[#32dde2]"
            >
              Get a Free Marketing Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ClientsSection({ clients }: { clients: ClientLogo[] }) {
  if (clients.length === 0) {
    return null;
  }

  const scrollingClients = Array.from({ length: 8 }).flatMap(() => clients);

  return (
    <section className="bg-[#f6f4f8] py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center ov-swipe-up">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#0c7f8c]">
            Our Clients
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#001b63] sm:text-4xl">
            Brands and small businesses we support.
          </h2>
        </div>

        <div className="ov-client-marquee mt-10" aria-label="Client logos">
          <div className="ov-client-track">
            {scrollingClients.map((client, index) => (
              <img
                key={`${client.id}-${index}`}
                src={client.logoUrl}
                alt={client.logoAlt}
                className="ov-client-logo"
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative bg-[#eef1f5] text-[#0e2a66] ov-swipe-up ov-delay-1">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10">
        <div className="grid auto-rows-fr gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-[240px] ov-card-in ov-delay-1">
            <h3 className="text-[18px] font-semibold text-[#0e2a66]">
              OptiVir Ads
            </h3>
            <p className="mt-5 text-sm leading-7 text-[#7d8ba8]">
              Kerala-based digital marketing agency helping small businesses
              grow through SEO, Google Ads, Meta Ads, social media marketing,
              and practical digital strategy.
            </p>
          </div>

          <div className="ov-card-in ov-delay-2">
            <FooterColumn title="Services" links={services} />
          </div>

          <div className="ov-card-in ov-delay-3">
            <FooterColumn title="Company" links={company} />
          </div>

          <div className="ov-card-in ov-delay-4">
            <h4 className="text-[18px] font-semibold text-[#0e2a66]">
              Connect
            </h4>

            <div className="mt-5 flex items-center gap-4">
              <SocialButton href="#" ariaLabel="Share">
                <Share2 className="h-4 w-4" />
              </SocialButton>

              <SocialButton
                href="mailto:optivirads@gmail.com"
                ariaLabel="Email"
              >
                <Mail className="h-4 w-4" />
              </SocialButton>
            </div>

            <p className="mt-6 text-sm text-[#7d8ba8]">
              Kannur, Kerala, India
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Open chat"
        className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#002b85] text-white shadow-lg"
      >
        <MessageSquare className="h-6 w-6" />
      </button>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-[18px] font-semibold text-[#0e2a66]">{title}</h4>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-[#7d8ba8] transition hover:text-[#0e2a66]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialButton({
  href,
  children,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  ariaLabel: string;
}) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#6d7893] shadow-sm transition hover:-translate-y-0.5 hover:text-[#0e2a66]"
    >
      {children}
    </Link>
  );
}