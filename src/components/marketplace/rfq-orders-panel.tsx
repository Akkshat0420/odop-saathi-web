"use client";

import { useCallback, useEffect, useState } from "react";
import { Boxes, CheckCircle2, KeyRound, MessageSquareText } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface RFQItem {
  id: string;
  title: string;
  craft_style: string;
  quantity: number;
  delivery_destination: string;
  status: string;
}

interface OrderItem {
  id: string;
  order_number: string;
  title: string;
  quantity: number;
  total_amount: string;
  status: string;
}

export function RfqOrdersPanel() {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [rfqs, setRfqs] = useState<RFQItem[]>([]);
  const [orders, setOrders] = useState<OrderItem[]>([]);

  const [title, setTitle] = useState("");
  const [craft, setCraft] = useState("Chikankari");
  const [qty, setQty] = useState("100");
  const [dest, setDest] = useState("New Delhi");
  const [submitting, setSubmitting] = useState(false);

  const loadBuyerData = useCallback(async (jwt: string) => {
    try {
      const [rRes, oRes] = await Promise.all([
        fetch(`${API_BASE}/procurement/rfqs/`, {
          headers: { Authorization: `Bearer ${jwt}` },
          cache: "no-store",
        }),
        fetch(`${API_BASE}/supply-chain/orders/`, {
          headers: { Authorization: `Bearer ${jwt}` },
          cache: "no-store",
        }),
      ]);
      if (rRes.ok) setRfqs(await rRes.json());
      if (oRes.ok) setOrders(await oRes.json());
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (token) loadBuyerData(token);
  }, [token, loadBuyerData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch(`${API_BASE}/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      setError("Invalid buyer credentials.");
      return;
    }
    const data = await res.json();
    setToken(data?.tokens?.access ?? null);
    setPassword("");
  }

  async function submitRfq(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !title.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/procurement/rfqs/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          craft_style: craft,
          quantity: Number(qty) || 1,
          delivery_destination: dest.trim(),
        }),
      });
      if (!res.ok) {
        throw new Error("Only Buyer accounts can submit RFQs.");
      }
      setTitle("");
      await loadBuyerData(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit RFQ.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mt-10 rounded-2xl border border-forest/15 bg-white/95 p-6 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-5 w-5 text-forest" />
          <div>
            <h2 className="text-base font-semibold text-forest">
              Buyer RFQ & Order Workspace
            </h2>
            <p className="text-xs text-charcoal/65">
              Submit bulk RFQs (<code className="text-[11px]">POST /api/v1/procurement/rfqs/</code>)
              and track confirmed orders (<code className="text-[11px]">GET /api/v1/supply-chain/orders/</code>).
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-2 text-xs text-terracotta">
          {error}
        </div>
      )}

      {!token ? (
        <form onSubmit={handleLogin} className="grid gap-3 sm:grid-cols-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Buyer email"
            className="rounded-lg border border-forest/20 px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="rounded-lg border border-forest/20 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-ivory hover:bg-forest-light"
          >
            <KeyRound className="h-4 w-4" />
            Buyer Sign In
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          <form onSubmit={submitRfq} className="grid gap-3 sm:grid-cols-5">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="RFQ Title (e.g. 200 Cotton Kurtas)"
              className="rounded-lg border border-forest/20 px-3 py-2 text-sm sm:col-span-2"
            />
            <input
              value={craft}
              onChange={(e) => setCraft(e.target.value)}
              placeholder="Craft"
              className="rounded-lg border border-forest/20 px-3 py-2 text-sm"
            />
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder="Qty"
              className="rounded-lg border border-forest/20 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-terracotta px-4 py-2 text-sm font-semibold text-ivory hover:bg-terracotta/90 disabled:opacity-50"
            >
              {submitting ? "Sending…" : "Submit RFQ"}
            </button>
          </form>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-forest/10 bg-ivory/60 p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                <MessageSquareText className="h-3.5 w-3.5" />
                My RFQs ({rfqs.length})
              </h3>
              {rfqs.length === 0 ? (
                <p className="mt-2 text-xs text-charcoal/65">No RFQs submitted yet.</p>
              ) : (
                <ul className="mt-3 space-y-2 text-xs">
                  {rfqs.map((r) => (
                    <li
                      key={r.id}
                      className="flex items-center justify-between rounded-lg bg-white px-3 py-2"
                    >
                      <span className="font-medium text-forest">
                        {r.title} ({r.quantity} pcs)
                      </span>
                      <span className="rounded bg-sage px-2 py-0.5 font-semibold text-forest">
                        {r.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-forest/10 bg-ivory/60 p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                <Boxes className="h-3.5 w-3.5" />
                Confirmed Orders ({orders.length})
              </h3>
              {orders.length === 0 ? (
                <p className="mt-2 text-xs text-charcoal/65">
                  No confirmed orders yet.
                </p>
              ) : (
                <ul className="mt-3 space-y-2 text-xs">
                  {orders.map((o) => (
                    <li
                      key={o.id}
                      className="flex items-center justify-between rounded-lg bg-white px-3 py-2"
                    >
                      <span className="inline-flex items-center gap-1 font-medium text-forest">
                        <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
                        {o.order_number} · ₹{o.total_amount}
                      </span>
                      <span className="rounded bg-gold/25 px-2 py-0.5 font-semibold text-charcoal">
                        {o.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
