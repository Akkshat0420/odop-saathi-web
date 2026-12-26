"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Fingerprint,
  MapPin,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface ProvenanceEvent {
  sequence_number: number;
  event_type: string;
  actor_display: string;
  occurred_at: string;
  evidence_reference: string;
  previous_event_hash: string;
  event_hash: string;
}

interface PassportVerifyResponse {
  passport_code: string;
  chain_integrity_valid: boolean;
  verification_status: string;
  product: {
    sku: string;
    title_en: string;
    title_hi: string;
    craft_style: string;
  };
  artisan: {
    display_name: string;
    district_name: string;
    district_code: string;
  };
  documented_materials: string;
  production_location: string;
  events: ProvenanceEvent[];
  last_updated: string;
  disclaimer: string;
}

export function PassportVerifier({ passportCode }: { passportCode: string }) {
  const [data, setData] = useState<PassportVerifyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`${API_BASE}/passports/${encodeURIComponent(passportCode)}/verify/`, {
      cache: "no-store",
    })
      .then(async (res) => {
        if (res.status === 404) {
          throw new Error("No public Digital Product Passport was found for this code.");
        }
        if (!res.ok) {
          throw new Error(`Verification API returned ${res.status}.`);
        }
        return (await res.json()) as PassportVerifyResponse;
      })
      .then((json) => setData(json))
      .catch((err) => setError(err instanceof Error ? err.message : "Lookup failed."))
      .finally(() => setLoading(false));
  }, [passportCode]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/passport"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-terracotta"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Passport Lookup
      </Link>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-terracotta">{passportCode}</p>
          <h1 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl">
            Provenance Verification Record
          </h1>
        </div>
        {data && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              data.chain_integrity_valid
                ? "bg-forest text-ivory"
                : "bg-terracotta text-ivory"
            }`}
          >
            {data.chain_integrity_valid ? (
              <>
                <ShieldCheck className="h-4 w-4 text-gold" />
                SHA-256 Chain Intact
              </>
            ) : (
              <>
                <ShieldAlert className="h-4 w-4" />
                Integrity Warning
              </>
            )}
          </span>
        )}
      </div>

      {loading && (
        <div className="mt-6 rounded-2xl border border-forest/15 bg-white/85 p-10 text-center text-sm text-charcoal/65">
          Verifying provenance hash chain against Render API…
        </div>
      )}

      {error && !loading && (
        <div className="mt-6 rounded-2xl border border-terracotta/30 bg-terracotta/10 p-8 text-center">
          <ShieldAlert className="mx-auto h-8 w-8 text-terracotta" />
          <p className="mt-3 text-base font-semibold text-forest">{error}</p>
          <p className="mt-1 text-xs text-charcoal/70">
            Double-check the code or issue a passport via{" "}
            <code className="text-[11px]">POST /api/v1/passports/issue/</code>.
          </p>
        </div>
      )}

      {data && !loading && (
        <div className="mt-6 space-y-6">
          {/* Identity Summary */}
          <section className="rounded-2xl border border-forest/15 bg-white p-6 shadow-xs">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
                  Product Identity
                </p>
                <p className="mt-1 text-lg font-semibold text-forest">
                  {data.product.title_en}
                </p>
                <p className="font-mono text-xs text-charcoal/60">
                  SKU: {data.product.sku}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
                  Verification Tier
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {data.verification_status}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
                  Public Artisan Record
                </p>
                <p className="mt-1 text-sm font-medium text-charcoal">
                  {data.artisan.display_name}
                </p>
                <p className="inline-flex items-center gap-1 text-xs text-charcoal/65">
                  <MapPin className="h-3.5 w-3.5 text-terracotta" />
                  {data.production_location}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
                  Documented Materials
                </p>
                <p className="mt-1 text-sm text-charcoal/85">
                  {data.documented_materials || "Not documented"}
                </p>
              </div>
            </div>
          </section>

          {/* Event Timeline */}
          <section className="rounded-2xl border border-forest/15 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center gap-2">
              <Fingerprint className="h-4.5 w-4.5 text-terracotta" />
              <h2 className="text-base font-semibold text-forest">
                Append-Only Event History ({data.events.length})
              </h2>
            </div>
            <ol className="space-y-4 border-l-2 border-sage pl-5">
              {data.events.map((ev) => (
                <li key={ev.event_hash} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-forest" />
                  <div className="rounded-xl border border-forest/10 bg-ivory/60 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-forest">
                        #{ev.sequence_number} · {ev.event_type}
                      </span>
                      <span className="font-mono text-[11px] text-charcoal/60">
                        {ev.occurred_at}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-charcoal/75">
                      Recorded by <strong>{ev.actor_display}</strong>
                      {ev.evidence_reference ? ` · Evidence: ${ev.evidence_reference}` : ""}
                    </p>
                    <p className="mt-2 font-mono text-[10px] text-charcoal/55">
                      hash: {ev.event_hash.slice(0, 20)}… · prev:{" "}
                      {ev.previous_event_hash.slice(0, 12)}…
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Disclaimer */}
          <div className="rounded-xl border border-terracotta/30 bg-terracotta/10 p-4 text-xs text-charcoal/85">
            <strong>Notice:</strong> {data.disclaimer}
          </div>
        </div>
      )}
    </div>
  );
}
