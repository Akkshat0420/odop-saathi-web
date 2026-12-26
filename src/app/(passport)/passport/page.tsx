import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function PassportPlaceholderPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Badge variant="gold">Scheduled for Phase 6</Badge>
      <h1 className="mt-4 text-3xl font-semibold text-forest">
        Digital Product Passport
      </h1>
      <p className="mt-2 font-devanagari text-base text-terracotta">
        डिजिटल उत्पाद पासपोर्ट
      </p>
      <Card className="mt-6">
        <p className="text-sm leading-relaxed text-charcoal/85">
          This route group will render public QR verification pages displaying
          documented product identity, materials, provenance event history, and
          explicit verification status distinctions.
        </p>
        <p className="mt-3 text-xs text-charcoal/65">
          Note: A QR code verifies the integrity of the digital record; it does not
          by itself prove physical authenticity against cloning.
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
