"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Cpu,
  Globe2,
  LayoutDashboard,
  Mic,
  Package,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/components/i18n/language-provider";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=85";

const PILLARS = [
  {
    titleEn: "Artisan Saathi",
    titleHi: "कारीगर साथी (मोबाइल ऐप)",
    descEn:
      "Voice-first Hindi onboarding, AI Product Studio, offline-tolerant drafts, orders, and business toolkit designed for low-connectivity craft clusters.",
    descHi:
      "सरल हिंदी आवाज़ से पंजीकरण, AI प्रोडक्ट स्टूडियो, ऑफ़लाइन ड्राफ्ट और ऑर्डर प्रबंधन — कम नेटवर्क वाले क्षेत्रों के लिए तैयार।",
    href: "/auth",
    ctaEn: "Artisan Sign In / OTP",
    ctaHi: "कारीगर लॉगिन / OTP",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
  },
  {
    titleEn: "Buyer Marketplace",
    titleHi: "क्रेता बाज़ार (एकल एवं थोक)",
    descEn:
      "Discover verified craft clusters by district, run explainable requirement matching, compare quotations, and manage bulk RFQs transparently.",
    descHi:
      "ज़िले और शिल्प के अनुसार खोजें, एकल उत्पाद या थोक ऑर्डर (RFQ) दें और कोटेशन की तुलना करें।",
    href: "/marketplace",
    ctaEn: "Explore Marketplace",
    ctaHi: "बाज़ार देखें",
    icon: ShoppingBag,
    image:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=80",
  },
  {
    titleEn: "Command Centre",
    titleHi: "ओडीओपी कमांड सेंटर",
    descEn:
      "Operational dashboard for platform, district, and cluster administrators tracking artisans, orders, delays, verification reviews, and live trends.",
    descHi:
      "प्रशासन, ज़िला अधिकारी और क्लस्टर प्रबंधकों के लिए कारीगर सत्यापन, ऑर्डर और रीयल-टाइम एनालिटिक्स डैशबोर्ड।",
    href: "/admin",
    ctaEn: "Open Command Centre",
    ctaHi: "कमांड सेंटर खोलें",
    icon: LayoutDashboard,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    titleEn: "Digital Craft Passport",
    titleHi: "डिजिटल उत्पाद पासपोर्ट",
    descEn:
      "Unique product and batch identities with append-only, SHA-256 hash-chained provenance events and public QR verification pages.",
    descHi:
      "हर उत्पाद या बैच की अनूठी डिजिटल पहचान, सुरक्षित इतिहास और QR कोड द्वारा सार्वजनिक सत्यापन।",
    href: "/passport",
    ctaEn: "Verify a Passport",
    ctaHi: "पासपोर्ट सत्यापित करें",
    icon: QrCode,
    image:
      "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=80",
  },
];

const STRATEGIC_PILLARS = [
  {
    num: "01",
    en: "Voice-first artisan economy",
    hi: "आवाज़-आधारित कारीगर अर्थव्यवस्था",
    descEn: "Operate the platform through natural Hindi conversations, not complicated forms.",
    descHi: "जटिल फॉर्म के बिना, सहज हिंदी बातचीत से पूरा प्लेटफॉर्म चलाएं।",
  },
  {
    num: "02",
    en: "Verifiable digital craft identity",
    hi: "सत्यापित डिजिटल शिल्प पहचान",
    descEn: "Every product or batch has documented provenance and public QR verification.",
    descHi: "हर उत्पाद और बैच का प्रमाणित इतिहास व QR सत्यापन पेज।",
  },
  {
    num: "03",
    en: "AI-powered global buyer matching",
    hi: "AI द्वारा वैश्विक क्रेता मिलान",
    descEn: "Match real buyer requirements with artisan capabilities, not just keywords.",
    descHi: "मात्रा, बजट और क्षमता के अनुसार सटीक कारीगर मिलान।",
  },
  {
    num: "04",
    en: "Collective artisan production",
    hi: "सामूहिक कारीगर उत्पादन",
    descEn: "Help multiple small artisans collaborate to fulfil larger commercial orders.",
    descHi: "छोटे कारीगर समूह मिलकर बड़े थोक ऑर्डर पूरे कर सकें।",
  },
  {
    num: "05",
    en: "District intelligence",
    hi: "ज़िला-स्तरीय बुद्धिमत्ता",
    descEn: "Real-time picture of the craft ecosystem, products, capacity, and buyer demand.",
    descHi: "हर ज़िले के शिल्प, उत्पादन क्षमता और मांग की रीयल-टाइम जानकारी।",
  },
  {
    num: "06",
    en: "Living craft knowledge library",
    hi: "जीवंत शिल्प ज्ञान पुस्तकालय",
    descEn: "Preserve techniques, stories, and knowledge with artisan participation and consent.",
    descHi: "कारीगरों की सहमति से पारंपरिक कला, टांकों और कहानियों का संरक्षण।",
  },
  {
    num: "07",
    en: "Rural-first digital infrastructure",
    hi: "ग्रामीण-प्रथम डिजिटल ढांचा",
    descEn: "Offline-tolerant mobile workflows, large Hindi UI, and low-bandwidth resilience.",
    descHi: "कम इंटरनेट में भी चलने वाला ऑफ़लाइन मोबाइल सिस्टम और बड़ी हिंदी लिखावट।",
  },
];

const SHARED_LAYERS = [
  { label: "AI Orchestration Engine", icon: Sparkles },
  { label: "Neon PostgreSQL", icon: Cpu },
  { label: "SHA-256 Provenance", icon: ShieldCheck },
  { label: "Voice & Multilingual (hi/en)", icon: Mic },
  { label: "Global Trade & RFQ", icon: Globe2 },
];

export function HeroShowcase() {
  const { lang } = useLanguage();
  const hi = lang === "hi";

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
              {hi
                ? "उत्तर प्रदेश ODOP · पायलट: लखनऊ चिकनकारी"
                : "Uttar Pradesh ODOP · Pilot: Lucknow Chikankari"}
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-forest sm:text-5xl lg:text-6xl">
              {hi ? "स्थानीय कारीगर से " : "From Local Artisan "}
              <span className="block text-terracotta">
                {hi ? "वैश्विक बाज़ार तक।" : "to Global Market."}
              </span>
            </h1>

            <p className="mt-3 font-devanagari text-lg font-medium text-forest/80">
              {hi
                ? "From Local Artisan to Global Market — एक एकीकृत डिजिटल अवसंरचना"
                : "स्थानीय कारीगर से वैश्विक बाज़ार तक — एक एकीकृत डिजिटल अवसंरचना"}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
              {hi
                ? "ओडीओपी साथी पारंपरिक कारीगरों, खुदरा व थोक खरीदारों, शिल्प समूहों और ज़िला प्रशासन को हिंदी आवाज़ पंजीकरण, AI कैटलॉग, डिजिटल पासपोर्ट और पारदर्शी व्यापार से जोड़ता है।"
                : "ODOP Saathi connects traditional artisans, individual & bulk buyers, craft clusters, and district administrators through voice-first onboarding, AI catalogue assistance, verifiable product passports, and transparent trade."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-ivory shadow-sm transition hover:bg-forest-light"
              >
                {hi ? "एकल एवं थोक बाज़ार देखें" : "Explore Individual & Bulk Marketplace"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-xl border border-forest/25 bg-white/85 px-5 py-3 text-sm font-semibold text-forest transition hover:bg-sage/60"
              >
                {hi ? "लॉगिन / पंजीकरण" : "Sign In / Register"}
              </Link>
              <Link
                href="/passport"
                className="inline-flex items-center gap-2 rounded-xl border border-terracotta/30 bg-terracotta/10 px-5 py-3 text-sm font-semibold text-terracotta transition hover:bg-terracotta/15"
              >
                <QrCode className="h-4 w-4" />
                {hi ? "पासपोर्ट जांचें" : "Verify Passport"}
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
                  {hi ? "पायलट शिल्प क्लस्टर" : "Heritage Cluster Pilot"}
                </p>
                <p className="mt-1 text-xl font-semibold">
                  {hi ? "लखनऊ चिकनकारी" : "Lucknow Chikankari"}
                </p>
                <p className="mt-1 text-xs text-ivory/80">
                  {hi
                    ? "GI टैग #102 · प्रमाण-आधारित डिजिटल उत्पाद पहचान"
                    : "GI Tag #102 · Evidence-backed digital product identities"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dual Commerce: Individual Retail vs Bulk / Wholesale Buyers */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
            {hi ? "दोनों प्रकार के खरीदारों के लिए" : "Built for Both Individual & Bulk Trade"}
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl">
            {hi
              ? "चाहे एक उत्पाद खरीदें या हज़ारों का थोक ऑर्डर दें"
              : "Order a single authentic piece or source bulk commercial batches"}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-forest/15 bg-white p-7 shadow-xs">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage text-forest">
              <Package className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-forest">
              {hi ? "एकल एवं खुदरा खरीदार (Individual / Retail)" : "Individual & Retail Buyers"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
              {hi
                ? "सीधे कारीगरों से प्रामाणिक हस्तशिल्प खरीदें, खुदरा मूल्य देखें, कहानी पढ़ें और QR कोड से डिजिटल पासपोर्ट सत्यापित करें।"
                : "Discover authentic single-unit craft pieces directly from Lucknow and UP artisans, view retail pricing, read craft stories, and verify provenance via QR."}
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-charcoal/75">
              <li>• {hi ? "MOQ 1 से उपलब्ध खुदरा उत्पाद" : "Retail listings starting at MOQ 1"}</li>
              <li>• {hi ? "QR डिजिटल उत्पाद पासपोर्ट सत्यापन" : "Instant QR Digital Craft Passport check"}</li>
              <li>• {hi ? "पारदर्शी कारीगर व ज़िला पहचान" : "Transparent artisan & district attribution"}</li>
            </ul>
            <Link
              href="/marketplace"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-terracotta"
            >
              {hi ? "एकल उत्पाद खोजें" : "Browse Individual Products"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-forest/20 bg-forest p-7 text-ivory shadow-xs">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/25 text-gold">
              <Boxes className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-semibold">
              {hi ? "थोक, बुटीक व निर्यात खरीदार (Bulk / B2B)" : "Bulk, Boutique & Export Buyers"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/80">
              {hi
                ? "मात्रा, बजट और डिलीवरी समय के अनुसार AI सप्लायर मिलान चलाएं, RFQ भेजें, कोटेशन की तुलना करें और उत्पादन व गुणवत्ता जांच ट्रैक करें।"
                : "Run explainable AI supplier matching by MOQ & lead time, submit structured RFQs, compare artisan quotations, and track production & QC stages."}
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-ivory/80">
              <li>• {hi ? "थोक मूल्य, MOQ और उत्पादन समय फ़िल्टर" : "Wholesale pricing, MOQ & lead-time filters"}</li>
              <li>• {hi ? "संरचित RFQ और कोटेशन तुलना" : "Structured RFQ & quotation comparison"}</li>
              <li>• {hi ? "क्लस्टर सहयोग द्वारा बड़े ऑर्डर की पूर्ति" : "Cluster capacity planning for large orders"}</li>
            </ul>
            <Link
              href="/marketplace"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-ivory"
            >
              {hi ? "थोक RFQ भेजें" : "Start Bulk Procurement (RFQ)"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Shared Intelligence Layer Strip */}
      <section className="border-y border-forest/10 bg-sage/45">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 py-5 sm:justify-between sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest/75">
            {hi ? "साझा इंटेलिजेंस लेयर" : "Shared Intelligence Layer"}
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
            {hi ? "एकीकृत डिजिटल ढांचा" : "Connected Digital Infrastructure"}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
            {hi
              ? "एक विश्वसनीय प्लेटफॉर्म पर चार विशेष अनुभव"
              : "Four purpose-built surfaces on one trusted platform"}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.titleEn}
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
                    alt={pillar.titleEn}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ivory/95 text-forest shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-devanagari text-xs font-medium text-terracotta">
                    {hi ? pillar.titleEn : pillar.titleHi}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-forest">
                    {hi ? pillar.titleHi : pillar.titleEn}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                    {hi ? pillar.descHi : pillar.descEn}
                  </p>
                  <Link
                    href={pillar.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition group-hover:text-terracotta"
                  >
                    {hi ? pillar.ctaHi : pillar.ctaEn}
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
            {hi ? "सात प्रमुख स्तंभ" : "Seven Strategic Pillars"}
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl">
            {hi
              ? "ग्रामीण शिल्प अर्थव्यवस्था के लिए निर्मित"
              : "Built for rural craft economies from the ground up"}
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
              <h3 className="mt-1.5 text-sm font-semibold text-forest">
                {hi ? p.hi : p.en}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75">
                {hi ? p.descHi : p.descEn}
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
              {hi ? "प्रमाण-आधारित विश्वास" : "Trust by Evidence — Never Assumed"}
            </span>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              {hi
                ? "पंजीकरण, समीक्षा और सरकारी प्रमाणन के बीच स्पष्ट अंतर"
                : "Clear separation between registration, review, and certification"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/80">
              {hi
                ? "ओडीओपी साथी पर पंजीकरण का अर्थ सरकारी प्रमाणन नहीं है। हर कारीगर और उत्पाद अपना वास्तविक सत्यापन स्तर दिखाता है।"
                : "ODOP Saathi never conflates platform sign-up with government endorsement. Every artisan and product displays its exact documented evidence tier."}
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { en: "Profile Submitted", hi: "प्रोफ़ाइल जमा" },
              { en: "Identity Verified", hi: "पहचान सत्यापित" },
              { en: "Business Reviewed", hi: "व्यापार समीक्षित" },
              { en: "Origin Documented", hi: "उत्पत्ति दर्ज" },
              { en: "Independently Inspected", hi: "स्वतंत्र जांच" },
            ].map((tier, i) => (
              <div
                key={tier.en}
                className="rounded-xl border border-ivory/15 bg-white/5 px-4 py-3"
              >
                <p className="text-[11px] font-semibold text-gold">Tier 0{i + 1}</p>
                <p className="mt-1 text-sm font-medium text-ivory">
                  {hi ? tier.hi : tier.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
