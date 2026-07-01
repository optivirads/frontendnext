import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { buildSeoMetadata, getPageBySlug } from "@/lib/wordpress";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug("about");

  const metadata = buildSeoMetadata(
    page,
    "/about",
    "About OptiVir Ads | Digital Marketing Company in Kerala",
    "Learn about OptiVir Ads, a Kerala-based digital marketing company helping local businesses grow with SEO, Google Ads, Meta Ads, social media marketing, and digital strategy."
  );

  return {
    ...metadata,
    alternates: {
      canonical: "/about",
    },
  };
}

// ─── Types ────────────────────────────────────────────────────────────────────

type ProcessStep = {
  value: string;
  label: string;
  bg: string;
  alignEnd?: boolean;
  dark?: boolean;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const VISION_POINTS = [
  "Local business understanding — We work with the realities of salons, cafés, clinics, shops, service providers, and small businesses in Kerala.",
  "Strategy before execution — Every SEO plan, ad campaign, content idea, and design decision starts with a clear business goal.",
  "Simple communication — We explain what we are doing, why it matters, and how it supports enquiries, visibility, and growth.",
];

const STORY_CARDS = [
  {
    icon: "◎",
    title: "We understand the business first",
    text: "Before creating content or running ads, we study your offer, audience, location, competition, sales process, and current digital presence.",
  },
  {
    icon: "◫",
    title: "We think local first",
    text: "Kerala customers often buy through trust, familiarity, proof, and local relevance. Our strategies are shaped around that behaviour.",
  },
  {
    icon: "✦",
    title: "We focus on practical growth",
    text: "We care about visibility, leads, enquiry quality, brand credibility, and conversions — not just likes, reach, or vanity numbers.",
  },
];

const PROCESS_STEPS: ProcessStep[] = [
  {
    value: "01",
    label: "Understand your business, audience, location, and competitors",
    bg: "bg-[#ece8ef]",
    alignEnd: true,
  },
  {
    value: "02",
    label: "Build a practical SEO, ads, content, or social media growth plan",
    bg: "bg-[#89e4ea]",
  },
  {
    value: "03",
    label: "Launch campaigns, improve visibility, and track performance",
    bg: "bg-[#172554]",
    dark: true,
  },
  {
    value: "04",
    label: "Optimise every month based on leads, traffic, and enquiry quality",
    bg: "bg-[#ece8ef]",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700">
      {children}
    </p>
  );
}

function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
    >
      {children}
    </Link>
  );
}

function OutlineButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-50"
    >
      {children}
    </Link>
  );
}

function VisionPoint({ text, index }: { text: string; index: number }) {
  return (
    <div className={`flex items-start gap-3 ov-card-in ov-delay-${index + 1}`}>
      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs text-white">
        ✓
      </div>

      <p className="text-sm leading-7 text-slate-700">{text}</p>
    </div>
  );
}

function StoryCard({ icon, title, text }: (typeof STORY_CARDS)[number]) {
  return (
    <div className="flex h-full min-h-[250px] flex-col rounded-[24px] bg-white p-6 shadow-sm">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef1f6] text-sm text-slate-700">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function ProcessCard({
  value,
  label,
  bg,
  dark = false,
  alignEnd = false,
}: ProcessStep) {
  return (
    <div
      className={`flex h-full min-h-[190px] rounded-[24px] p-5 shadow-sm ${bg}`}
    >
      <div
        className={`flex h-full flex-col ${
          alignEnd ? "justify-end" : "justify-start"
        }`}
      >
        <p
          className={`text-3xl font-bold ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          {value}
        </p>

        <p
          className={`mt-3 text-sm leading-6 ${
            dark ? "text-white/80" : "text-slate-700"
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  );
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-6 lg:px-8 xl:pt-12">
      <div className="grid gap-10 xl:grid-cols-2 xl:items-center">
        <div className="max-w-xl ov-pop-up">
          <SectionLabel>About OptiVir Ads</SectionLabel>

          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
            A Kerala-based digital marketing company built for local business
            growth.
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-7 text-slate-600 sm:text-base">
            OptiVir Ads helps small businesses, service brands, clinics,
            salons, cafés, shops, and local companies in Kerala grow online
            through SEO, Google Ads, Meta Ads, social media marketing, content
            strategy, and practical digital execution.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton href="/contact">Work With Us</PrimaryButton>
            <OutlineButton href="/services">Explore Services</OutlineButton>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[580px] xl:justify-self-end ov-pop-up ov-delay-1">
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_16px_40px_rgba(15,23,42,0.12)]">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop"
              alt="OptiVir Ads digital marketing team discussing SEO, ads, and local business growth strategy in Kerala"
              className="h-[340px] w-full object-cover sm:h-[420px] xl:h-[520px]"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          <div className="absolute -bottom-5 left-4 rounded-2xl border border-teal-200 bg-white px-4 py-3 shadow-lg sm:left-6">
            <p className="text-2xl font-bold text-slate-900">Local-first</p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Strategy made for <br /> Kerala businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionSection() {
  return (
    <section className="border-t border-white/60 py-14">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8 ov-swipe-up ov-delay-1">
        <SectionLabel>Why we exist</SectionLabel>

        <blockquote className="mx-auto mt-5 max-w-3xl text-2xl font-semibold italic leading-relaxed text-slate-900 sm:text-3xl">
          &quot;We help Kerala businesses get discovered, look credible, and
          convert online attention into real enquiries.&quot;
        </blockquote>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          Many business owners know they need digital marketing, but they do not
          always know where to start or who to trust. Our role is to simplify
          that journey with honest guidance, practical strategy, and consistent
          execution.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="h-[2px] w-10 bg-teal-700" />
          <span className="h-[2px] w-4 bg-slate-300" />
          <span className="h-[2px] w-4 bg-slate-300" />
        </div>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section className="bg-white/40 py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr] xl:items-start">
          <div className="max-w-xl">
            <div className="ov-swipe-up">
              <SectionLabel>How we work</SectionLabel>

              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Practical digital marketing without confusing jargon.
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:text-base">
                We combine local market understanding with modern SEO, paid ads,
                content, and social media execution. That means your brand does
                not just look good — it becomes easier to find, trust, contact,
                and choose.
              </p>
            </div>

            <div className="mt-7 space-y-4">
              {VISION_POINTS.map((point, index) => (
                <VisionPoint key={point} text={point} index={index} />
              ))}
            </div>
          </div>

          <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.value}
                className={`ov-card-in ov-delay-${index + 1}`}
              >
                <ProcessCard {...step} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between ov-swipe-up">
          <div className="max-w-2xl">
            <SectionLabel>What makes us different</SectionLabel>

            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              We build digital marketing systems that small businesses can
              actually use.
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-slate-600 sm:text-base">
              Our work is not limited to posting content or running ads. We look
              at your full digital presence — positioning, messaging, search
              visibility, creatives, landing pages, social profiles, and
              follow-up.
            </p>
          </div>

          <OutlineButton href="/contact">Talk to OptiVir Ads</OutlineButton>
        </div>

        <div className="mt-10 grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
          {STORY_CARDS.map((card, index) => (
            <div
              key={card.title}
              className={`ov-card-in ov-delay-${index + 1}`}
            >
              <StoryCard {...card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="px-5 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[28px] bg-[var(--brand-primary)] px-6 py-12 text-center text-white shadow-sm sm:px-10 sm:py-14 ov-card-in ov-delay-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
          Ready to grow?
        </p>

        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          Let’s turn your online presence into a real growth channel.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
          Whether you need SEO, Google Ads, Meta Ads, social media management,
          or a clearer digital strategy, we can help you start with the right
          plan.
        </p>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-teal-400"
          >
            Start Your Growth Story
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="bg-[#f5f3f8] text-slate-900">
      <BreadcrumbSchema
  items={[
    {
      name: "Home",
      url: "/",
    },
    {
      name: "About",
      url: "/about",
    },
  ]}
/>
      <HeroSection />
      <MissionSection />
      <VisionSection />
      <StorySection />
      <CTASection />
    </main>
  );
}