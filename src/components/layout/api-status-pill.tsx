"use client";

import { useEffect, useState } from "react";

type StatusState = "checking" | "online" | "offline";

export function ApiStatusPill() {
  const [status, setStatus] = useState<StatusState>("checking");

  useEffect(() => {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";
    const controller = new AbortController();

    fetch(`${baseUrl}/health/`, { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? setStatus("online") : setStatus("offline")))
      .catch(() => setStatus("offline"));

    return () => controller.abort();
  }, []);

  if (status === "checking") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-3 py-1 text-xs font-medium text-charcoal/70">
        <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
        Checking API…
      </span>
    );
  }

  if (status === "online") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-sage/80 px-3 py-1 text-xs font-medium text-forest">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
        </span>
        API Live · Neon DB Connected
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta/10 px-3 py-1 text-xs font-medium text-terracotta">
      <span className="h-2 w-2 rounded-full bg-terracotta" />
      API Standby (Cold Start)
    </span>
  );
}
