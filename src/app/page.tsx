import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const SURFACES = [
  {
    title: "Buyer Marketplace",
    hindi: "क्रेता बाज़ार",
    href: "/marketplace",
    badge: "Planned — Phase 7",
    description:
      "District- and craft-wise discovery, explainable supplier matching, bulk RFQs, and quotation comparison.",
  },
  {
    title: "Digital Product Passport",
    hindi: "डिजिटल उत्पाद पासपोर्ट",
    href: "/passport",
    badge: "Planned — Phase 6",
    description:
      "QR-based public verification records backed by append-only, hash-chained provenance event histories.",
  },
  {
    title: "ODOP Administration",
    hindi: "ओडीओपी प्रशासन",
    href: "/admin",
    badge: "Planned — Phase 9",
    description:
      "Role-scoped dashboards for platform, district, and cluster administrators with verified auditability.",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
      <header className="mb-14 border-b border-forest/15 pb-10">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Badge variant="forest">Phase 1 Foundation</Badge>
          <Badge variant="gold">Pilot: Lucknow Chikankari</Badge>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-forest sm:text-5xl">
          ODOP Saathi
        </h1>
        <p className="mt-2 font-devanagari text-lg font-medium text-terracotta">
          स्थानीय कारीगर से वैश्विक बाज़ार तक — From Local Artisan to Global Market
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/85">
          A modular digital operating layer connecting Uttar Pradesh artisans, buyers,
          and district ecosystems through voice-first onboarding, verifiable provenance,
          and structured B2B commerce.
        </p>
      </header>

      <section aria-labelledby="surfaces-heading">
        <h2
          id="surfaces-heading"
          className="mb-6 text-sm font-semibold uppercase tracking-wider text-forest/75"
        >
          Web Application Surfaces
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {SURFACES.map((surface) => (
            <Link key={surface.href} href={surface.href} className="group block">
              <Card className="h-full transition-colors group-hover:border-forest/40 group-hover:bg-white">
                <div className="mb-4">
                  <Badge variant="sage">{surface.badge}</Badge>
                </div>
                <h3 className="text-xl font-semibold text-forest">{surface.title}</h3>
                <p className="mt-1 font-devanagari text-sm text-terracotta">
                  {surface.hindi}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                  {surface.description}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-xl border border-forest/15 bg-sage/45 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-forest">
          Design System Tokens
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {[
            { name: "Forest Green", hex: "#123C32", cls: "bg-forest" },
            { name: "Rich Ivory", hex: "#F7F3EA", cls: "bg-ivory border border-charcoal/15" },
            { name: "Terracotta", hex: "#B9684D", cls: "bg-terracotta" },
            { name: "Antique Gold", hex: "#C6A15B", cls: "bg-gold" },
            { name: "Charcoal", hex: "#242A28", cls: "bg-charcoal" },
            { name: "Soft Sage", hex: "#DCE7DD", cls: "bg-sage border border-charcoal/10" },
          ].map((token) => (
            <div key={token.hex} className="space-y-1.5">
              <div className={`h-10 w-full rounded-md ${token.cls}`} />
              <p className="text-xs font-medium text-charcoal">{token.name}</p>
              <p className="font-mono text-[11px] text-charcoal/65">{token.hex}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
