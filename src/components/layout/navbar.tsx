"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Calculator, LayoutDashboard, Menu, QrCode, ShoppingBag, Sparkles, X } from "lucide-react";
import { useState } from "react";

import { ApiStatusPill } from "./api-status-pill";

const NAV_LINKS = [
  { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  { href: "/passport", label: "Craft Passport", icon: QrCode },
  { href: "/knowledge", label: "Knowledge", icon: BookOpen },
  { href: "/tools", label: "Tools", icon: Calculator },
  { href: "/admin", label: "Command Centre", icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-ivory shadow-xs">
            <Sparkles className="h-4.5 w-4.5 text-gold" />
          </div>
          <div className="leading-tight">
            <p className="text-base font-semibold tracking-tight text-forest">
              ODOP Saathi
            </p>
            <p className="font-devanagari text-[11px] font-medium text-terracotta">
              ओडीओपी साथी · उत्तर प्रदेश
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-forest text-ivory"
                    : "text-charcoal/80 hover:bg-sage/60 hover:text-forest"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ApiStatusPill />
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-forest/15 text-forest md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-forest/10 bg-ivory px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-sage/60"
                >
                  <Icon className="h-4 w-4 text-forest" />
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <ApiStatusPill />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
