"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, KeyRound, ShieldAlert, Smartphone, UserPlus } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

type TabMode = "login" | "register" | "otp";

export function AuthPortal() {
  const [tab, setTab] = useState<TabMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"BUYER" | "ARTISAN">("BUYER");
  const [phone, setPhone] = useState("+91");
  const [otpCode, setOtpCode] = useState("");
  const [otpPreview, setOtpPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionUser, setSessionUser] = useState<{
    email?: string | null;
    phone_number?: string | null;
    role: string;
    full_name: string;
  } | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "Invalid email or password.");
      setSessionUser(data.user);
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/auth/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          full_name: fullName,
          role,
          preferred_language: role === "ARTISAN" ? "hi" : "en",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(JSON.stringify(data?.error?.details || data));
      setSessionUser(data.user);
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  async function requestOtp() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/auth/otp/request/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone_number: phone, preferred_language: "hi" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "OTP request failed.");
      setOtpPreview(data.dev_only_otp_preview ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "OTP request failed.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/auth/otp/verify/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone_number: phone,
          code: otpCode,
          full_name: fullName,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "OTP verification failed.");
      setSessionUser(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-forest/15 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
          ODOP Saathi · Access & Accounts
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-forest">
          Sign In or Create Account
        </h1>
        <p className="mt-1 font-devanagari text-xs text-charcoal/70">
          लॉगिन या नया खाता बनाएं (कारीगर / क्रेता / प्रशासन)
        </p>

        {/* Mode Tabs */}
        <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-ivory p-1">
          {[
            { id: "login" as const, label: "Sign In", icon: KeyRound },
            { id: "register" as const, label: "Register", icon: UserPlus },
            { id: "otp" as const, label: "Artisan OTP", icon: Smartphone },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setError(null);
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
                  tab === item.id
                    ? "bg-forest text-ivory"
                    : "text-charcoal/75 hover:text-forest"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-2.5 text-xs text-terracotta">
            {error}
          </div>
        )}

        {sessionUser ? (
          <div className="mt-6 rounded-2xl border border-forest/20 bg-sage/45 p-5">
            <div className="flex items-center gap-2 text-forest">
              <CheckCircle2 className="h-5 w-5" />
              <p className="text-sm font-semibold">
                Authenticated as {sessionUser.full_name || sessionUser.email || sessionUser.phone_number}
              </p>
            </div>
            <p className="mt-1 text-xs text-charcoal/75">
              Assigned Role: <strong className="text-forest">{sessionUser.role}</strong>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/marketplace"
                className="rounded-lg bg-forest px-3.5 py-2 text-xs font-semibold text-ivory"
              >
                Go to Marketplace
              </Link>
              <Link
                href="/admin"
                className="rounded-lg border border-forest/25 bg-white px-3.5 py-2 text-xs font-semibold text-forest"
              >
                Open Command Centre
              </Link>
            </div>
          </div>
        ) : (
          <>
            {tab === "login" && (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-forest py-2.5 text-sm font-semibold text-ivory hover:bg-forest-light disabled:opacity-50"
                >
                  {loading ? "Signing in…" : "Sign In"}
                </button>
              </form>
            )}

            {tab === "register" && (
              <form onSubmit={handleRegister} className="mt-6 space-y-4">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name / पूरा नाम"
                  className="w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="password"
                  required
                  minLength={10}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password (min 10 chars)"
                  className="w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as "BUYER" | "ARTISAN")}
                  className="w-full rounded-xl border border-forest/20 bg-white px-3.5 py-2.5 text-sm text-forest"
                >
                  <option value="BUYER">Buyer (Retail / Bulk / Export)</option>
                  <option value="ARTISAN">Artisan / Craft Workshop</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-forest py-2.5 text-sm font-semibold text-ivory hover:bg-forest-light disabled:opacity-50"
                >
                  {loading ? "Creating Account…" : "Create Account"}
                </button>
              </form>
            )}

            {tab === "otp" && (
              <form onSubmit={verifyOtp} className="mt-6 space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+919876543210"
                    className="flex-1 rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={requestOtp}
                    disabled={loading}
                    className="rounded-xl bg-terracotta px-4 py-2 text-xs font-semibold text-ivory"
                  >
                    Send OTP
                  </button>
                </div>
                {otpPreview && (
                  <p className="rounded-lg bg-sage px-3 py-1.5 text-xs text-forest">
                    Dev Mock OTP Preview: <strong>{otpPreview}</strong>
                  </p>
                )}
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Artisan Name / कारीगर का नाम"
                  className="w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="6-digit OTP"
                  className="w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-forest py-2.5 text-sm font-semibold text-ivory hover:bg-forest-light disabled:opacity-50"
                >
                  Verify & Sign In
                </button>
              </form>
            )}
          </>
        )}

        <div className="mt-6 flex items-start gap-2 rounded-xl border border-forest/15 bg-ivory/80 p-3.5 text-xs text-charcoal/75">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
          <p>
            <strong>Admin Role Security:</strong> Public signup only creates{" "}
            <code>BUYER</code> or <code>ARTISAN</code> accounts.{" "}
            <code>CLUSTER_ADMIN</code>, <code>DISTRICT_ADMIN</code>, and{" "}
            <code>PLATFORM_ADMIN</code> roles are assigned strictly by an existing
            Platform Administrator in{" "}
            <Link href="/admin" className="font-semibold text-forest underline">
              Command Centre → Users & Roles
            </Link>{" "}
            (or via Django <code>createsuperuser</code> for initial setup).
          </p>
        </div>
      </div>
    </main>
  );
}
