"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Globe2,
  LayoutDashboard,
  Mic,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=85";

const PILLARS = [
  {
    title: "Artisan Saathi",
    hindi: "कारीगर साथी · मोबाइल ऐप",
    description:
      "Voice-first Hindi onboarding, AI Product Studio, offline-tolerant drafts, orders, and business toolkit designed for low-connectivity craft clusters.",
    href: "#ecosystem",
    cta: "Flutter Android & iOS",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Buyer Marketplace",
    hindi: "क्रेता बाज़ार · वैश्विक व्यापार",
    description:
      "Discover verified craft clusters by district, run explainable requirement matching, compare quotations, and manage bulk RFQs transparently.",
    href: "/marketplace",
    cta: "Explore Marketplace",
    icon: ShoppingBag,
    image:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Command Centre",
    hindi: "ओडीओपी कमांड सेंटर",
    description:
      "Operational dashboard for platform, district, and cluster administrators tracking artisans, orders, delays, verification reviews, and live trends.",
    href: "/admin",
    cta: "Open Command Centre",
    icon: LayoutDashboard,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Digital Craft Passport",
    hindi: "डिजिटल उत्पाद पासपोर्ट",
    description:
      "Unique product and batch identities with append-only, SHA-256 hash-chained provenance events and public QR verification pages.",
    href: "/passport",
    cta: "Verify a Passport",
    icon: QrCode,
    image:
      "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=80",
  },
];

const SHARED_LAYERS = [
  { label: "AI Orchestration Engine", icon: Sparkles },
  { label: "Neon PostgreSQL", icon: Cpu },
  { label: "SHA-256 Provenance", icon: ShieldCheck },
  { label: "Voice & Multilingual (hi/en)", icon: Mic },
  { label: "Global Trade & RFQ", icon: Globe2 },
];

const STRATEGIC_PILLARS = [
  { num: "01", title: "Voice-first artisan economy", desc: "Operate the platform through natural Hindi conversations, not complicated forms." },
  { num: "02", title: "Verifiable digital craft identity", desc: "Every product or batch has documented provenance and public QR verification." },
  { num: "03", title: "AI-powered global buyer matching", desc: "Match real buyer requirements with artisan capabilities, not just keywords." },
  { num: "04", title: "Collective artisan production", desc: "Help multiple small artisans collaborate to fulfil larger commercial orders." },
  { num: "05", title: "District intelligence", desc: "Real-time picture of the craft ecosystem, products, capacity, and buyer demand." },
  { num: "06", title: "Living craft knowledge library", desc: "Preserve techniques, stories, and knowledge with artisan participation and consent." },
  { num: "07", title: "Rural-first digital infrastructure", desc: "Offline-tolerant mobile workflows, large Hindi UI, and low-bandwidth resilience." },
];

export function HeroShowcase() {
  return (
    <div className="overflow-x-clip">
      {/* Editorial Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/15 px-3.5 py-1 text-xs font-semibold text-forest">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              Uttar Pradesh ODOP · Pilot: Lucknow Chikankari
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-forest sm:text-5xl lg:text-6xl">
              From Local Artisan{" "}
              <span className="block text-terracotta">to Global Market.</span>
            </h1>

            <p className="mt-3 font-devanagari text-lg font-medium text-forest/80">
              स्थानीय कारीगर से वैश्विक बाज़ार तक — एक एकीकृत डिजिटल अवसंरचना
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
              ODOP Saathi connects traditional artisans, buyers, craft clusters, and
              district administrators through voice-first onboarding, AI catalogue
              assistance, verifiable product passports, and transparent bulk trade.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-ivory shadow-sm transition hover:bg-forest-light"
              >
                Explore Buyer Marketplace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-xl border border-forest/25 bg-white/80 px-5 py-3 text-sm font-semibold text-forest transition hover:bg-sage/60"
              >
                Open Command Centre
              </Link>
              <Link
                href="/passport"
                className="inline-flex items-center gap-2 rounded-xl border border-terracotta/30 bg-terracotta/10 px-5 py-3 text-sm font-semibold text-terracotta transition hover:bg-terracotta/15"
              >
                <QrCode className="h-4 w-4" />
                Verify Passport
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-forest/15 bg-forest/5 shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_IMAGE}
                alt="Traditional Indian handcrafted textile embroidery"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-ivory">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  Heritage Cluster Pilot
                </p>
                <p className="mt-1 text-xl font-semibold">Lucknow Chikankari</p>
                <p className="mt-1 text-xs text-ivory/80">
                  GI Tag #102 · Evidence-backed digital product identities
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Shared Intelligence Layer Strip */}
      <section className="border-y border-forest/10 bg-sage/45">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 py-5 sm:justify-between sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest/75">
            Shared Intelligence Layer
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SHARED_LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <span
                  key={layer.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-white/80 px-3 py-1 text-xs font-medium text-forest"
                >
                  <Icon className="h-3.5 w-3.5 text-terracotta" />
                  {layer.label}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four Connected Surfaces */}
      <section
        id="ecosystem"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
            Connected Digital Infrastructure
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
            Four purpose-built surfaces on one trusted platform
          </h2>
          <p className="mt-3 text-base text-charcoal/75">
            Every user role gets an experience designed specifically for their work —
            from low-literacy mobile artisans to global B2B buyers and district officers.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-forest/15 bg-white/85 shadow-xs transition hover:-translate-y-0.5 hover:border-forest/35 hover:shadow-md"
              >
                <div className="relative h-48 overflow-hidden bg-forest/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ivory/95 text-forest shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-devanagari text-xs font-medium text-terracotta">
                    {pillar.hindi}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-forest">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                    {pillar.description}
                  </p>
                  <Link
                    href={pillar.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition group-hover:text-terracotta"
                  >
                    {pillar.cta}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 7 Strategic Pillars */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
            Seven Strategic Pillars
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl">
            Built for rural craft economies from the ground up
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STRATEGIC_PILLARS.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl border border-forest/15 bg-white/85 p-5"
            >
              <span className="font-mono text-xs font-bold text-terracotta">
                {p.num}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold text-forest">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Honest Verification Tiers Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-forest/15 bg-forest p-8 text-ivory sm:p-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">
              <ShieldCheck className="h-3.5 w-3.5" />
              Trust by Evidence — Never Assumed
            </span>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Clear separation between registration, review, and certification
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/80">
              ODOP Saathi never conflates platform sign-up with government endorsement.
              Every artisan and product displays its exact documented evidence tier.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "Profile Submitted",
              "Identity Verified",
              "Business Reviewed",
              "Origin Documented",
              "Independently Inspected",
            ].map((tier, i) => (
              <div
                key={tier}
                className="rounded-xl border border-ivory/15 bg-white/5 px-4 py-3"
              >
                <p className="text-[11px] font-semibold text-gold">Tier 0{i + 1}</p>
                <p className="mt-1 text-sm font-medium text-ivory">{tier}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
