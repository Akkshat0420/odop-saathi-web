import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-forest/15 bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-ivory">ODOP Saathi</h3>
            <p className="mt-1 font-devanagari text-sm text-gold">
              स्थानीय कारीगर से वैश्विक बाज़ार तक — From Local Artisan to Global Market
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
              One connected digital infrastructure empowering Uttar Pradesh artisans,
              buyers, craft clusters, and district administrators. Starting with the
              Lucknow Chikankari pilot.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold">
              Ecosystem Surfaces
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-ivory/80">
              <li>
                <Link href="/marketplace" className="hover:text-ivory">
                  Buyer Marketplace
                </Link>
              </li>
              <li>
                <Link href="/passport" className="hover:text-ivory">
                  Digital Craft Passport
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-ivory">
                  ODOP Command Centre
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold">
              Trust Notice
            </h4>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ivory/75">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              Platform registration does not imply government certification or
              endorsement. Verification tiers are displayed transparently with
              supporting evidence.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-ivory/15 pt-6 text-xs text-ivory/60">
          ODOP Saathi · Digital Craft Infrastructure Prototype · UI Phase 1
        </div>
      </div>
    </footer>
  );
}
