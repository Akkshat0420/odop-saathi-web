"use client";

import { useEffect, useState } from "react";
import { BookOpen, MapPin, ShieldCheck } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface KnowledgeEntry {
  id: string;
  craft_style: string;
  district_code: string;
  title_en: string;
  title_hi: string;
  technique_summary: string;
  story_text: string;
  contributor_name?: string;
}

export function KnowledgeLibrary() {
  const [entries, setEntries] = useState<KnowledgeEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/catalogue/knowledge/`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setEntries(Array.isArray(data) ? data : []))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-forest/15 bg-forest p-8 text-ivory sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold text-gold">
          <BookOpen className="h-3.5 w-3.5" />
          Living Craft Knowledge Library
        </span>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Craft Techniques, Traditions & Artisan Stories
        </h1>
        <p className="mt-1 font-devanagari text-sm text-gold/90">
          जीवंत शिल्प ज्ञान पुस्तकालय · कारीगर की सहमति से संरक्षित
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/80">
          Every documented stitch, regional motif, and artisan story published here
          requires explicit artisan participation and consent.
        </p>
      </section>

      <section className="mt-10">
        {loading ? (
          <div className="rounded-2xl border border-forest/15 bg-white/80 p-10 text-center text-sm text-charcoal/65">
            Loading consented knowledge entries…
          </div>
        ) : entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-forest/25 bg-white/75 p-12 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-forest/45" />
            <p className="mt-3 text-base font-semibold text-forest">
              No consented knowledge entries published yet
            </p>
            <p className="mt-1 text-sm text-charcoal/70">
              Entries appear here only after an artisan submits and grants consent via{" "}
              <code className="text-xs">POST /api/v1/catalogue/knowledge/</code>.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-forest/15 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-sage px-2.5 py-0.5 font-medium text-forest">
                    {entry.craft_style}
                  </span>
                  <span className="inline-flex items-center gap-1 text-forest">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Consented Record
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-semibold text-forest">
                  {entry.title_en}
                </h2>
                {entry.title_hi && (
                  <p className="font-devanagari text-xs text-terracotta">
                    {entry.title_hi}
                  </p>
                )}
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {entry.technique_summary}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-forest/10 pt-3 text-xs text-charcoal/65">
                  <span>{entry.contributor_name || "Artisan Contributor"}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-terracotta" />
                    {entry.district_code}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
