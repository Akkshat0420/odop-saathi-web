"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  MapPin,
  Package,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

import { RfqOrdersPanel } from "./rfq-orders-panel";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

const HERO_IMG =
  "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1400&q=80";

interface PublicProduct {
  id: string;
  sku: string;
  title_en: string;
  title_hi: string;
  description_en: string;
  craft_style: string;
  material_notes: string;
  min_order_quantity: number;
  production_lead_time_days: number;
  wholesale_price: string | null;
  retail_price: string | null;
  currency: string;
  artisan: {
    display_name: string;
    district_name: string;
    district_code: string;
    verification_status: string;
  };
}

interface MatchResult {
  product_id: string;
  sku: string;
  title_en: string;
  artisan_display_name: string;
  district_code: string;
  wholesale_price: string | null;
  min_order_quantity: number;
  score: number;
  match_factors: string[];
  verification_status: string;
}

export function MarketplaceView() {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("");
  const [craft, setCraft] = useState("");

  // Explainable AI Matching state
  const [matchCraft, setMatchCraft] = useState("Chikankari");
  const [matchDistrict, setMatchDistrict] = useState("UP-LKO");
  const [matchMaterial, setMatchMaterial] = useState("cotton");
  const [matchQty, setMatchQty] = useState("50");
  const [matchBudget, setMatchBudget] = useState("1000");
  const [matches, setMatches] = useState<MatchResult[] | null>(null);
  const [matching, setMatching] = useState(false);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (district) params.set("district", district);
      if (craft) params.set("craft", craft);
      const qs = params.toString();
      const res = await fetch(
        `${API_BASE}/catalogue/products/${qs ? `?${qs}` : ""}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      }
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [query, district, craft]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  async function runMatching(e: React.FormEvent) {
    e.preventDefault();
    setMatching(true);
    try {
      const res = await fetch(`${API_BASE}/procurement/match/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          craft_style: matchCraft,
          district_code: matchDistrict,
          material: matchMaterial,
          quantity: Number(matchQty) || undefined,
          target_unit_budget: matchBudget ? Number(matchBudget) : undefined,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setMatches(Array.isArray(data.matches) ? data.matches : []);
      }
    } catch {
      setMatches([]);
    } finally {
      setMatching(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Trade Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-forest/15 bg-forest text-ivory">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMG}
          alt="Handcrafted Indian textiles for global B2B sourcing"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-2xl p-8 sm:p-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold text-gold">
            Global B2B & Retail Trade
          </span>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Buyer Marketplace
          </h1>
          <p className="mt-1 font-devanagari text-sm text-gold/90">
            क्रेता बाज़ार · प्रामाणिक शिल्प एवं थोक खरीद
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ivory/85">
            Discover artisan-approved ODOP catalogues by district and craft. Compare
            MOQs, lead times, and documented verification tiers before sending an RFQ.
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="mt-8 rounded-2xl border border-forest/15 bg-white/90 p-5 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-charcoal/45" />
            <input
              type="text"
              placeholder="Search products, crafts, keywords…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-forest/20 bg-ivory/40 py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <select
            aria-label="Filter by district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm text-forest"
          >
            <option value="">All Districts</option>
            <option value="UP-LKO">Lucknow (UP-LKO)</option>
            <option value="UP-VNS">Varanasi (UP-VNS)</option>
            <option value="UP-AGR">Agra (UP-AGR)</option>
          </select>
          <select
            aria-label="Filter by craft"
            value={craft}
            onChange={(e) => setCraft(e.target.value)}
            className="rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm text-forest"
          >
            <option value="">All Crafts</option>
            <option value="Chikankari">Chikankari</option>
            <option value="Zardozi">Zardozi</option>
            <option value="Banarasi">Banarasi Weaving</option>
          </select>
          <button
            type="button"
            onClick={loadProducts}
            className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-4 py-2 text-sm font-medium text-ivory hover:bg-forest-light"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Apply
          </button>
        </div>
      </section>

      {/* Explainable AI Requirement Matching */}
      <section className="mt-8 rounded-2xl border border-gold/40 bg-gold/10 p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-terracotta" />
          <div>
            <h2 className="text-base font-semibold text-forest">
              Explainable Buyer-Supplier Matching
            </h2>
            <p className="text-xs text-charcoal/70">
              Scores published products transparently via{" "}
              <code className="text-[11px]">POST /api/v1/procurement/match/</code>.
              Relevance score never replaces supplier verification.
            </p>
          </div>
        </div>
        <form onSubmit={runMatching} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input
            value={matchCraft}
            onChange={(e) => setMatchCraft(e.target.value)}
            placeholder="Craft style"
            className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm"
          />
          <input
            value={matchDistrict}
            onChange={(e) => setMatchDistrict(e.target.value)}
            placeholder="District code"
            className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm"
          />
          <input
            value={matchMaterial}
            onChange={(e) => setMatchMaterial(e.target.value)}
            placeholder="Material"
            className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={1}
            value={matchQty}
            onChange={(e) => setMatchQty(e.target.value)}
            placeholder="Qty"
            className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={1}
            value={matchBudget}
            onChange={(e) => setMatchBudget(e.target.value)}
            placeholder="Max ₹/unit"
            className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={matching}
            className="rounded-lg bg-terracotta px-4 py-2 text-sm font-semibold text-ivory hover:bg-terracotta/90 disabled:opacity-50"
          >
            {matching ? "Matching…" : "Find Matches"}
          </button>
        </form>

        {matches !== null && (
          <div className="mt-4 rounded-xl border border-forest/15 bg-white/90 p-4">
            {matches.length === 0 ? (
              <p className="text-xs text-charcoal/70">
                No published listings matched these criteria yet. Once artisans approve
                and publish products, ranked matches with factor breakdowns appear here.
              </p>
            ) : (
              <ul className="space-y-3">
                {matches.map((m) => (
                  <li
                    key={m.product_id}
                    className="flex flex-wrap items-start justify-between gap-2 border-b border-forest/10 pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-forest">{m.title_en}</p>
                      <p className="text-xs text-charcoal/70">
                        {m.artisan_display_name} · {m.district_code} · MOQ{" "}
                        {m.min_order_quantity}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {m.match_factors.map((f) => (
                          <span
                            key={f}
                            className="inline-flex items-center gap-1 rounded-full bg-sage px-2 py-0.5 text-[11px] text-forest"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="rounded-lg bg-forest px-2.5 py-1 text-xs font-semibold text-ivory">
                      Score {m.score}/100
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Live Published Catalogue */}
      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-forest">
          Published Products ({products.length})
        </h2>
        {loading ? (
          <div className="rounded-2xl border border-forest/15 bg-white/80 p-12 text-center text-sm text-charcoal/65">
            Loading published catalogue from Render API…
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest/25 bg-white/75 px-6 py-16 text-center">
            <Package className="h-9 w-9 text-forest/45" />
            <p className="mt-3 text-base font-semibold text-forest">
              No published products in this filter yet
            </p>
            <p className="mt-1 max-w-md text-sm text-charcoal/70">
              Only artisan-approved <code className="text-xs">PUBLISHED</code> products
              appear here — never placeholder listings masquerading as real inventory.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="rounded-2xl border border-forest/15 bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-medium text-forest">
                    {product.craft_style || "ODOP Craft"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-charcoal/65">
                    <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                    {product.artisan.verification_status}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-forest">
                  {product.title_en}
                </h3>
                {product.title_hi && (
                  <p className="font-devanagari text-xs text-terracotta">
                    {product.title_hi}
                  </p>
                )}
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal/75">
                  {product.description_en || "Artisan-approved product listing."}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-forest/10 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1 text-charcoal/70">
                    <MapPin className="h-3.5 w-3.5 text-terracotta" />
                    {product.artisan.district_name}
                  </span>
                  <span className="font-semibold text-forest">
                    MOQ {product.min_order_quantity} · {product.production_lead_time_days}d lead
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      <RfqOrdersPanel />
    </div>
  );
}
