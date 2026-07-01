import Link from "next/link";

import type { Metadata } from "next";
import { buildSeoMetadata, getPageBySlug } from "@/lib/wordpress";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import ItemListSchema from "@/components/seo/ItemListSchema";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug("services");

  return buildSeoMetadata(
    page,
    "/services",
    "Digital Marketing Services in Kerala | SEO, Google Ads & Meta Ads",
    "Explore SEO, Google Ads, Meta Ads, social media marketing, and digital growth services for Kerala businesses from OptiVir Ads."
  );
}

const serviceCards = [
  {
    title: "SEO Services in Kerala",
    text: "Improve your Google visibility with technical SEO, local SEO, on-page optimisation, content structure, and search-focused website improvements.",
    icon: "⌕",
  },
  {
    title: "Google Ads Services",
    text: "Reach people who are actively searching for your services with high-intent Google Ads campaigns focused on leads, conversions, and return on ad spend.",
    icon: "◔",
  },
  {
    title: "Meta & Instagram Ads",
    text: "Run creative-led Facebook and Instagram ad campaigns designed to build awareness, generate enquiries, and retarget interested customers.",
    icon: "◎",
  },
  {
    title: "Social Media Marketing",
    text: "Build a stronger brand presence with content planning, post design, captions, profile optimisation, and consistent social media execution.",
    icon: "◉",
  },
];

const processPoints = [
  {
    title: "Discovery & Positioning",
    text: "We understand your business, audience, location, competition, offer, and current digital presence before choosing the right marketing channels.",
  },
  {
    title: "Strategy & Execution",
    text: "We create a focused SEO, ads, content, or social media plan and launch work that aligns with your goals, budget, and growth stage.",
  },
  {
    title: "Optimisation & Scaling",
    text: "We track performance, improve weak areas, and scale what is already working so your digital marketing becomes more effective over time.",
  },
];

const highlightPoints = [
  {
    title: "Local Market Fit",
    text: "We shape campaigns with Kerala’s customer behaviour, language context, search habits, and local trust signals in mind.",
  },
  {
    title: "Premium Creative Direction",
    text: "Every service is delivered with polished execution, clear messaging, and a visual standard that helps your brand look credible.",
  },
  {
    title: "Performance-Driven Work",
    text: "We focus on measurable outcomes like visibility, leads, enquiries, conversion quality, and meaningful digital growth.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#f6f4f8] text-[#041b57]">
      <BreadcrumbSchema
  items={[
    {
      name: "Home",
      url: "/",
    },
    {
      name: "Services",
      url: "/services",
    },
  ]}
/>
<ItemListSchema
      name="Digital Marketing Services in Kerala"
      description="OptiVir Ads provides comprehensive digital marketing services in Kerala, including SEO, Google Ads, Meta Ads, and social media management."
      items={[
        {
          name: "SEO Services",
          url: "/services/seo",
          description: "Improve your website's visibility in search engine results."
        },
        {
          name: "Google Ads Campaigns",
          url: "/services/google-ads",
          description: "Run targeted advertising campaigns on Google Search and Display Network."
        },
        {
          name: "Meta Ads Campaigns",
          url: "/services/meta-ads",
          description: "Create engaging ad campaigns on Facebook and Instagram."
        },
        {
          name: "Social Media Management",
          url: "/services/social-media-management",
          description: "Manage and grow your social media presence effectively."
        }
      ]}
    />

    
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-6 lg:px-8 xl:pt-12">
        <div className="grid items-center gap-12 xl:grid-cols-[1fr_1.05fr]">
          <div className="max-w-2xl ov-pop-up">
            <p className="inline-flex rounded-full bg-[#8ee4ea] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0b7280]">
              Digital Marketing Services in Kerala
            </p>

            <h1 className="mt-6 text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-[var(--brand-primary)] sm:text-5xl lg:text-6xl xl:text-7xl">
              SEO, ads, and
              <br />
              social media services
              <br />
              built for{" "}
              <span className="text-[#0c7f8c]">
                business growth.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#33456f] sm:text-lg">
              OptiVir Ads provides digital marketing services in Kerala for
              small businesses, service brands, clinics, salons, cafés, shops,
              and growth-focused companies. Our services cover SEO, Google Ads,
              Meta Ads, social media management, content strategy, and local
              digital growth.
            </p>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[var(--brand-primary)] px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,27,99,0.18)] transition hover:bg-[#001552]"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px] xl:justify-self-end ov-pop-up ov-delay-1">
            <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop"
                alt="Digital marketing services strategy discussion for Kerala businesses"
                className="h-[360px] w-full object-cover sm:h-[460px] xl:h-[620px]"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            <div className="absolute -bottom-6 left-4 rounded-[22px] border border-[#0c7f8c] bg-white px-6 py-5 shadow-[0_14px_30px_rgba(15,23,42,0.14)] sm:left-6">
              <p className="text-4xl font-bold text-[var(--brand-primary)]">
                360°
              </p>
              <p className="mt-2 text-sm leading-6 text-[#33456f]">
                SEO, ads, content
                <br />
                and social media.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/70 py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8 ov-swipe-up ov-delay-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#0c7f8c]">
            What We Offer
          </p>

          <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-bold leading-tight tracking-[-0.03em] text-[var(--brand-primary)] sm:text-4xl lg:text-5xl">
            Focused digital marketing services that help businesses compete,
            convert, and scale.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#33456f]">
            Choose the service you need today, or combine SEO, ads, content,
            and social media into one complete growth system.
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
          <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-4">
            {serviceCards.map((card, index) => (
              <div
                key={card.title}
                className={`ov-card-in ov-delay-${index + 1}`}
              >
                <div className="flex h-full min-h-[330px] flex-col rounded-[28px] bg-white p-8 shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ece9f0] text-xl text-[var(--brand-primary)]">
                    {card.icon}
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold text-[var(--brand-primary)]">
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

      <section className="bg-white/55 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-14 xl:grid-cols-[0.88fr_1.12fr] xl:items-start">
            <div className="max-w-xl">
              <div className="ov-swipe-up">
                <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] text-[var(--brand-primary)] sm:text-5xl">
                  How our digital marketing process works.
                </h2>

                <p className="mt-6 text-lg leading-9 text-[#33456f]">
                  Every project starts with clarity. We understand your current
                  position, choose the right channels, launch focused campaigns,
                  and keep improving based on data.
                </p>
              </div>

              <div className="mt-10 space-y-6">
                {processPoints.map((item, index) => (
                  <div
                    key={item.title}
                    className={`flex items-start gap-4 ov-card-in ov-delay-${
                      index + 1
                    }`}
                  >
                    <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-[#0c7f8c] shadow-sm">
                      ✓
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-[var(--brand-primary)]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-base leading-8 text-[#33456f]">
                        {item.text}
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
                    <p className="text-5xl font-bold text-[var(--brand-primary)]">
                      SEO
                    </p>
                    <p className="mt-3 text-base text-[#33456f]">
                      Organic visibility that compounds over time
                    </p>
                  </div>
                </div>
              </div>

              <div className="ov-card-in ov-delay-2">
                <div className="flex h-full min-h-[260px] rounded-[28px] bg-[#8ee4ea] p-8 shadow-sm">
                  <div>
                    <p className="text-2xl font-semibold text-[#0c7f8c]">↗</p>

                    <p className="mt-14 max-w-[240px] text-3xl font-medium leading-tight tracking-[-0.03em] text-[#0b7280]">
                      Paid campaigns built for enquiries and conversion.
                    </p>
                  </div>
                </div>
              </div>

              <div className="ov-card-in ov-delay-3">
                <div className="relative h-full min-h-[260px] overflow-hidden rounded-[28px] bg-[#21386d] shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop"
                    alt="Performance dashboard for SEO and advertising campaign optimisation"
                    className="h-full w-full object-cover opacity-45"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="absolute inset-0 bg-[#21386d]/35" />

                  <div className="absolute inset-0 p-8">
                    <p className="max-w-[240px] text-4xl font-semibold leading-tight tracking-[-0.03em] text-white">
                      Strategy guided by search, content, and performance data.
                    </p>
                  </div>
                </div>
              </div>

              <div className="ov-card-in ov-delay-4">
                <div className="flex h-full min-h-[260px] rounded-[28px] bg-[#ece9f0] p-8 shadow-sm">
                  <div>
                    <p className="text-5xl font-bold text-[var(--brand-primary)]">
                      Leads
                    </p>

                    <p className="mt-3 text-base text-[#33456f]">
                      Digital support focused on visibility, enquiries, and
                      growth
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between ov-swipe-up">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] text-[var(--brand-primary)] sm:text-5xl">
                Why Kerala businesses choose our digital marketing services.
              </h2>

              <p className="mt-6 text-lg leading-9 text-[#33456f]">
                We bring local understanding, premium execution, and
                performance-first thinking into every campaign, whether you need
                SEO, Google Ads, Meta Ads, or social media marketing.
              </p>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-[#b9c1d1] bg-transparent px-7 py-4 text-sm font-semibold text-[var(--brand-primary)] transition hover:bg-white"
              >
                Discuss Your Requirements
              </Link>
            </div>
          </div>

          <div className="mt-12 grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
            {highlightPoints.map((item, index) => (
              <div
                key={item.title}
                className={`ov-card-in ov-delay-${index + 1}`}
              >
                <div className="flex h-full min-h-[300px] flex-col rounded-[28px] bg-white p-8 shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ece9f0] text-xl text-[var(--brand-primary)]">
                    ✦
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold text-[var(--brand-primary)]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-base leading-8 text-[#33456f]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[36px] bg-[var(--brand-primary)] px-8 py-16 text-center text-white shadow-[0_16px_40px_rgba(0,27,99,0.18)] sm:px-12 sm:py-20 ov-card-in ov-delay-1">
          <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Ready to choose the right digital marketing service for your
            business?
          </h2>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#12d4da] px-8 py-4 text-sm font-semibold text-[var(--brand-primary)] transition hover:bg-[#32dde2]"
            >
              Start Your Growth Story
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}