import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function MarketplacePlaceholderPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Badge variant="gold">Scheduled for Phase 7</Badge>
      <h1 className="mt-4 text-3xl font-semibold text-forest">Buyer Marketplace</h1>
      <p className="mt-2 font-devanagari text-base text-terracotta">क्रेता बाज़ार</p>
      <Card className="mt-6">
        <p className="text-sm leading-relaxed text-charcoal/85">
          This route group is reserved for district- and craft-wise discovery,
          explainable buyer matching, verified supplier indicators, RFQs, and
          quotation workflows.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block text-sm font-medium text-forest underline underline-offset-4"
        >
          ← Back to ODOP Saathi Foundation
        </Link>
      </Card>
    </main>
  );
}
