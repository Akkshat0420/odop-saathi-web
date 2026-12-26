"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

const VERIFICATION_TIERS = [
  "IDENTITY_VERIFIED",
  "BUSINESS_DETAILS_REVIEWED",
  "ORIGIN_DOCUMENTED",
  "INDEPENDENTLY_VERIFIED",
  "CERTIFICATION_EVIDENCE_AVAILABLE",
];

export function VerificationReviewPanel({ token }: { token: string | null }) {
  const [artisanId, setArtisanId] = useState("");
  const [tier, setTier] = useState("BUSINESS_DETAILS_REVIEWED");
  const [note, setNote] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !artisanId.trim()) return;
    setSaving(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch(
        `${API_BASE}/admin-intel/artisans/${encodeURIComponent(artisanId.trim())}/verify/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            verification_status: tier,
            evidence_note: note.trim(),
          }),
        }
      );
      if (!res.ok) {
        throw new Error(`Verification API returned ${res.status}.`);
      }
      const data = await res.json();
      setResult(
        `Updated artisan ${data.artisan_id} from ${data.previous_status} to ${data.verification_status} (logged to AuditLog).`
      );
      setNote("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification update failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mb-6 rounded-2xl border border-forest/20 bg-white p-6 shadow-xs">
      <div className="mb-4 flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-forest" />
        <div>
          <h2 className="text-base font-semibold text-forest">
            Artisan Verification Review
          </h2>
          <p className="text-xs text-charcoal/65">
            District/Platform Admins update tiered verification status with mandatory
            audit evidence.
          </p>
        </div>
      </div>

      {!token ? (
        <p className="text-xs text-terracotta">
          Sign in as District or Platform Admin above to submit verification reviews.
        </p>
      ) : (
        <form onSubmit={submitReview} className="grid gap-3 sm:grid-cols-4">
          <input
            required
            value={artisanId}
            onChange={(e) => setArtisanId(e.target.value)}
            placeholder="Artisan Profile UUID"
            className="rounded-lg border border-forest/20 px-3 py-2 text-xs font-mono"
          />
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value)}
            className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-xs"
          >
            {VERIFICATION_TIERS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            required
            minLength={5}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Evidence review note"
            className="rounded-lg border border-forest/20 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-forest px-4 py-2 text-xs font-semibold text-ivory hover:bg-forest-light disabled:opacity-50"
          >
            {saving ? "Saving…" : "Record Verification"}
          </button>
        </form>
      )}

      {result && (
        <p className="mt-3 rounded-lg bg-sage px-3 py-2 text-xs font-medium text-forest">
          {result}
        </p>
      )}
      {error && (
        <p className="mt-3 rounded-lg bg-terracotta/10 px-3 py-2 text-xs text-terracotta">
          {error}
        </p>
      )}
    </section>
  );
}
