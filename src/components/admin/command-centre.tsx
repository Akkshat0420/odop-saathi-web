"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Boxes,
  CheckCircle2,
  Database,
  Info,
  KeyRound,
  LogOut,
  MapPin,
  Menu,
  Package,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { COMMAND_CENTRE_NAV, type ModuleStatus } from "./sidebar-config";
import { UsersRolesPanel } from "./users-roles-panel";
import { VerificationReviewPanel } from "./verification-panel";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface OverviewData {
  scope: string;
  metrics: {
    registered_artisans: number;
    reviewed_or_verified_profiles: number;
    active_published_products: number;
    rfq_enquiries: number;
    confirmed_orders: number;
    committed_order_value_inr: string;
  };
  district_distribution: Array<{
    district_code: string;
    district_name: string;
    artisan_count: number;
  }>;
  craft_distribution: Array<{
    craft_style: string;
    product_count: number;
  }>;
  metric_definitions: Record<string, string>;
}

interface HealthData {
  status: string;
  service: string;
  version: string;
  timestamp: string;
  checks: { database: string };
}

interface CapabilitiesData {
  languages: {
    supported_text: string[];
    planned_dialects_not_yet_tested: string[];
  };
  capabilities: Record<string, { status: string; provider: string }>;
}

const STATUS_BADGE: Record<ModuleStatus, string> = {
  live: "bg-forest/15 text-forest",
  preview: "bg-gold/25 text-charcoal",
  planned: "bg-charcoal/8 text-charcoal/60",
};

export function CommandCentre() {
  const [activeId, setActiveId] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [districtScope, setDistrictScope] = useState<"" | "UP-LKO">("");

  const [health, setHealth] = useState<HealthData | null>(null);
  const [capabilities, setCapabilities] = useState<CapabilitiesData | null>(null);
  const [publicProductCount, setPublicProductCount] = useState<number | null>(null);
  const [publicArtisanCount, setPublicArtisanCount] = useState<number | null>(null);

  const [token, setToken] = useState<string | null>(null);
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const loadPublicStatus = useCallback(async () => {
    try {
      const [hRes, cRes, pRes, aRes] = await Promise.all([
        fetch(`${API_BASE}/health/`, { cache: "no-store" }),
        fetch(`${API_BASE}/ai/capabilities/`, { cache: "no-store" }),
        fetch(`${API_BASE}/catalogue/products/`, { cache: "no-store" }),
        fetch(`${API_BASE}/artisans/public/`, { cache: "no-store" }),
      ]);
      if (hRes.ok) setHealth(await hRes.json());
      if (cRes.ok) setCapabilities(await cRes.json());
      if (pRes.ok) {
        const list = await pRes.json();
        setPublicProductCount(Array.isArray(list) ? list.length : 0);
      }
      if (aRes.ok) {
        const list = await aRes.json();
        setPublicArtisanCount(Array.isArray(list) ? list.length : 0);
      }
    } catch {
      // Surface standby cleanly without crashing
    }
  }, []);

  const loadAdminOverview = useCallback(
    async (jwt: string, district: string) => {
      setLoading(true);
      setAuthError(null);
      try {
        const query = district ? `?district=${encodeURIComponent(district)}` : "";
        const res = await fetch(`${API_BASE}/admin-intel/overview/${query}`, {
          headers: { Authorization: `Bearer ${jwt}` },
          cache: "no-store",
        });
        if (!res.ok) {
          throw new Error(
            res.status === 403
              ? "Signed-in account does not have Cluster/District/Platform Admin role."
              : `Overview API returned ${res.status}`
          );
        }
        setOverview(await res.json());
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : "Could not load overview");
        setOverview(null);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    loadPublicStatus();
  }, [loadPublicStatus]);

  useEffect(() => {
    if (token) {
      const scope = activeId === "district-intel" ? "UP-LKO" : districtScope;
      loadAdminOverview(token, scope);
    }
  }, [token, districtScope, activeId, loadAdminOverview]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch(`${API_BASE}/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        throw new Error("Invalid email or password.");
      }
      const data = await res.json();
      const access = data?.tokens?.access as string | undefined;
      if (!access) throw new Error("No access token returned by API.");
      setToken(access);
      setShowLogin(false);
      setPassword("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setLoading(false);
    }
  }

  const m = overview?.metrics;
  const kpiCards = [
    {
      label: "Registered Artisans",
      value: m ? m.registered_artisans : publicArtisanCount ?? "—",
      sub: m ? "All DB profiles (admin view)" : "Opted-in public profiles",
      icon: Users,
    },
    {
      label: "Reviewed / Verified",
      value: m ? m.reviewed_or_verified_profiles : "—",
      sub: m ? "Status ≠ UNVERIFIED" : "Admin sign-in required",
      icon: ShieldCheck,
    },
    {
      label: "Published Products",
      value: m ? m.active_published_products : publicProductCount ?? "—",
      sub: "Artisan-approved catalogues",
      icon: Package,
    },
    {
      label: "RFQ Enquiries",
      value: m ? m.rfq_enquiries : "—",
      sub: "Enquiries only (NOT sales)",
      icon: Sparkles,
    },
    {
      label: "Confirmed Orders",
      value: m ? m.confirmed_orders : "—",
      sub: "Accepted quotation orders",
      icon: Boxes,
    },
    {
      label: "Committed Value (INR)",
      value: m ? `₹${m.committed_order_value_inr}` : "—",
      sub: "Recorded non-cancelled orders",
      icon: CheckCircle2,
    },
  ];

  const districtChartData = (overview?.district_distribution ?? []).map((d) => ({
    name: d.district_name,
    artisans: d.artisan_count,
  }));

  const craftChartData = (overview?.craft_distribution ?? []).map((c) => ({
    name: c.craft_style || "Unspecified",
    products: c.product_count,
  }));

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-0 lg:flex-row">
      {/* Mobile Sidebar Toggle */}
      <div className="flex items-center justify-between border-b border-forest/15 bg-white/80 px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-forest/20 text-forest"
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <span className="text-sm font-semibold text-forest">
            ODOP Command Centre
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowLogin(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-1.5 text-xs font-medium text-ivory"
        >
          <KeyRound className="h-3.5 w-3.5" />
          {token ? "Connected" : "Admin Sign In"}
        </button>
      </div>

      {/* 9-Group Operational Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "block" : "hidden"
        } w-full shrink-0 border-r border-forest/15 bg-white/80 lg:block lg:w-72`}
      >
        <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto px-3 py-5">
          <div className="mb-4 px-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              ODOP Command Centre
            </p>
            <p className="mt-0.5 text-[11px] text-charcoal/60">
              9-group operational navigation
            </p>
          </div>

          <div className="space-y-5">
            {COMMAND_CENTRE_NAV.map((group) => (
              <div key={group.number}>
                <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-forest/65">
                  {group.number}. {group.title}
                </p>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveId(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                          active
                            ? "bg-forest text-ivory"
                            : "text-charcoal/80 hover:bg-sage/60 hover:text-forest"
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span
                          className={`ml-2 shrink-0 rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase ${
                            active
                              ? "bg-ivory/20 text-ivory"
                              : STATUS_BADGE[item.status]
                          }`}
                        >
                          {item.status}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Command Centre Content */}
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Action Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              {activeId === "district-intel"
                ? "District Intelligence · UP-LKO"
                : "State & Cluster Operations"}
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl">
              {activeId === "district-intel"
                ? "Lucknow Chikankari Pilot"
                : "ODOP Command Dashboard"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter district"
              value={activeId === "district-intel" ? "UP-LKO" : districtScope}
              onChange={(e) => setDistrictScope(e.target.value as "" | "UP-LKO")}
              className="rounded-lg border border-forest/20 bg-white px-3 py-2 text-xs font-medium text-forest"
            >
              <option value="">All UP Districts</option>
              <option value="UP-LKO">Lucknow (UP-LKO)</option>
            </select>

            <button
              type="button"
              onClick={() => {
                loadPublicStatus();
                if (token) loadAdminOverview(token, districtScope);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-forest/20 bg-white px-3 py-2 text-xs font-medium text-forest hover:bg-sage/50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>

            {token ? (
              <button
                type="button"
                onClick={() => {
                  setToken(null);
                  setOverview(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-terracotta/30 bg-terracotta/10 px-3 py-2 text-xs font-semibold text-terracotta"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowLogin(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2 text-xs font-semibold text-ivory hover:bg-forest-light"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Admin Sign In (Live DB)
              </button>
            )}
          </div>
        </div>

        {/* Auth Error Notice */}
        {authError && (
          <div className="mb-6 rounded-xl border border-terracotta/35 bg-terracotta/10 px-4 py-3 text-sm text-terracotta">
            {authError}
          </div>
        )}

        {activeId === "verification" && <VerificationReviewPanel token={token} />}
        {activeId === "rbac" && <UsersRolesPanel token={token} />}

        {/* Inline Admin Sign-in Panel */}
        {showLogin && !token && (
          <motion.form
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleLogin}
            className="mb-6 rounded-2xl border border-forest/20 bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-forest">
                  Authenticate for RBAC-Protected Admin Metrics
                </h2>
                <p className="text-xs text-charcoal/65">
                  Calls <code className="text-[11px]">POST /api/v1/auth/login/</code>{" "}
                  on your live Render backend. Credentials are never stored.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLogin(false)}
                className="text-charcoal/50 hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="email"
                required
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg border border-forest/20 px-3 py-2 text-sm"
              />
              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-lg border border-forest/20 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-ivory hover:bg-forest-light disabled:opacity-50"
              >
                {loading ? "Signing in…" : "Load Live Metrics"}
              </button>
            </div>
          </motion.form>
        )}

        {/* KPI Cards Grid */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {kpiCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="rounded-2xl border border-forest/15 bg-white/90 p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-charcoal/70">{card.label}</p>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sage/80 text-forest">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-forest">
                  {card.value}
                </p>
                <p className="mt-1 text-[11px] text-charcoal/60">{card.sub}</p>
              </motion.div>
            );
          })}
        </section>

        {/* Interactive Recharts Row */}
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-forest/15 bg-white/90 p-5">
            <h2 className="text-sm font-semibold text-forest">
              District-wise Artisan Distribution
            </h2>
            <p className="text-xs text-charcoal/60">
              Live from PostgreSQL <code className="text-[11px]">ArtisanProfile</code>
            </p>
            <div className="mt-4 h-64">
              {districtChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={districtChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dce7dd" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="artisans" fill="#123c32" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-forest/20 bg-ivory/60 px-6 text-center">
                  <MapPin className="h-6 w-6 text-forest/50" />
                  <p className="mt-2 text-xs font-medium text-forest">
                    {token
                      ? "No artisan records in this scope yet."
                      : "Sign in as District or Platform Admin to load live district bars."}
                  </p>
                  <p className="mt-1 text-[11px] text-charcoal/60">
                    Charts never display fabricated sample counts.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-forest/15 bg-white/90 p-5">
            <h2 className="text-sm font-semibold text-forest">
              Published Craft Distribution
            </h2>
            <p className="text-xs text-charcoal/60">
              Only artisan-approved <code className="text-[11px]">PUBLISHED</code> products
            </p>
            <div className="mt-4 h-64">
              {craftChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={craftChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dce7dd" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="products" fill="#b9684d" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-forest/20 bg-ivory/60 px-6 text-center">
                  <Package className="h-6 w-6 text-terracotta/60" />
                  <p className="mt-2 text-xs font-medium text-forest">
                    No published products recorded yet.
                  </p>
                  <p className="mt-1 text-[11px] text-charcoal/60">
                    Real counts appear automatically once artisans approve & publish.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* System Health & AI Capabilities Strip */}
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-forest/15 bg-white/90 p-5">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-forest" />
              <h2 className="text-sm font-semibold text-forest">
                Live Backend Health & Database
              </h2>
            </div>
            <div className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between border-b border-forest/10 pb-2">
                <span className="text-charcoal/70">API Service</span>
                <span className="font-semibold text-forest">
                  {health ? `${health.service} v${health.version}` : "Connecting…"}
                </span>
              </div>
              <div className="flex justify-between border-b border-forest/10 pb-2">
                <span className="text-charcoal/70">Neon PostgreSQL</span>
                <span className="font-semibold text-forest">
                  {health?.checks.database === "ok" ? "Connected (ok)" : "Checking"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal/70">Last Probe</span>
                <span className="font-mono text-[11px] text-charcoal/75">
                  {health?.timestamp ?? "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-forest/15 bg-white/90 p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-terracotta" />
              <h2 className="text-sm font-semibold text-forest">
                AI Provider Readiness Matrix
              </h2>
            </div>
            <div className="mt-4 space-y-2 text-xs">
              {capabilities ? (
                Object.entries(capabilities.capabilities).map(([key, val]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between border-b border-forest/10 pb-2 last:border-0"
                  >
                    <span className="text-charcoal/75">{key}</span>
                    <span className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-medium text-forest">
                      {val.status} · {val.provider}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-charcoal/60">Loading live AI capability matrix…</p>
              )}
            </div>
          </div>
        </section>

        {/* Honest Metric Definitions */}
        <section className="mt-6 rounded-2xl border border-forest/15 bg-sage/45 p-5">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-forest" />
            <h2 className="text-sm font-semibold text-forest">
              Metric Definitions & Data Integrity Policy
            </h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
            Every figure on ODOP Saathi is computed strictly from live PostgreSQL records.
            Estimated economic impact, unverified exports, or government adoption claims
            are never displayed as actual performance. RFQ enquiries are always separated
            from confirmed orders.
          </p>
          {overview?.metric_definitions && (
            <ul className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
              {Object.entries(overview.metric_definitions).map(([k, v]) => (
                <li key={k} className="rounded-lg bg-white/75 px-3 py-2">
                  <strong className="text-forest">{k}:</strong>{" "}
                  <span className="text-charcoal/75">{v}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
