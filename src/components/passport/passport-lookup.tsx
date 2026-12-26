"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Fingerprint,
  Hammer,
  PackageCheck,
  QrCode,
  Search,
  ShieldAlert,
  ShieldCheck,
  Truck,
} from "lucide-react";

const TIMELINE_STAGES = [
  { label: "Product Registered", desc: "Initial product details & batch reference recorded.", icon: QrCode },
  { label: "Artisan Confirmation", desc: "Artisan explicitly confirms public information.", icon: CheckCircle2 },
  { label: "Production Started", desc: "Production batch start logged by cluster/artisan.", icon: Hammer },
  { label: "Quality Inspection", desc: "Checklist results & evidence attached by reviewer.", icon: ClipboardCheck },
  { label: "Batch Completed", desc: "Completion recorded before dispatch.", icon: PackageCheck },
  { label: "Dispatch Recorded", desc: "Carrier and tracking metadata appended.", icon: Truck },
];

export function PassportLookup() {
  const router = useRouter();
  const [code, setCode] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) return;
    router.push(`/passport/${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="rounded-3xl border border-forest/15 bg-forest p-8 text-ivory sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold text-gold">
          <Fingerprint className="h-3.5 w-3.5" />
          SHA-256 Hash-Chained Provenance
        </span>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Digital Craft Passport
        </h1>
        <p className="mt-1 font-devanagari text-sm text-gold/90">
          डिजिटल उत्पाद पासपोर्ट · पारदर्शी उत्पत्ति और इतिहास सत्यापन
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/80">
          Enter a passport code printed beside a product QR tag to verify its
          append-only digital provenance chain directly from Neon PostgreSQL.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-wrap gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-charcoal/45" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. ODOP-UP-LKO-A1B2C3D4"
              className="w-full rounded-xl bg-ivory px-10 py-2.5 text-sm font-mono text-charcoal placeholder:font-sans placeholder:text-charcoal/45"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-gold/90"
          >
            <ShieldCheck className="h-4 w-4" />
            Verify Passport
          </button>
        </form>
      </section>

      {/* Provenance Lifecycle */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold text-forest">
          Six-Stage Append-Only Provenance Timeline
        </h2>
        <p className="mt-1 text-sm text-charcoal/70">
          Every recorded event links cryptographically to the previous event digest
          using canonical JSON SHA-256 hashing — tamper-evident without blockchain overhead.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TIMELINE_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.label}
                className="rounded-2xl border border-forest/15 bg-white/90 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sage text-forest">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-terracotta">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-forest">
                  {stage.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                  {stage.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Honesty Notice */}
      <section className="mt-8 rounded-2xl border border-terracotta/30 bg-terracotta/10 p-5">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
          <div className="text-xs leading-relaxed text-charcoal/85">
            <p className="font-semibold text-terracotta">
              Important Verification Distinction
            </p>
            <p className="mt-1">
              A QR code verifies the integrity of this <strong>digital record</strong>{" "}
              — it does <strong>not</strong> by itself prove physical authenticity
              against tag cloning. Artisan declarations, document reviews, physical
              inspections, and independent certifications (such as GI Authorised User
              or Craftmark) are distinct evidence levels.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
