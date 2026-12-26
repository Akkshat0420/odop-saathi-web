import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ passportCode: string }>;
}

export default async function PassportDetailPage({ params }: PageProps) {
  const { passportCode } = await params;

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge variant="forest">Digital Product Passport</Badge>
        <Badge variant="gold">Code: {passportCode}</Badge>
      </div>
      <h1 className="text-3xl font-semibold text-forest">
        Provenance Verification Record
      </h1>
      <p className="mt-1 font-devanagari text-sm text-terracotta">
        डिजिटल उत्पाद पासपोर्ट सत्यापन
      </p>

      <Card className="mt-6 space-y-4">
        <p className="text-sm text-charcoal/85">
          Live verification data is served from{" "}
          <code className="rounded bg-sage px-1.5 py-0.5 text-xs">
            GET /api/v1/passports/{passportCode}/verify/
          </code>
          . Start the backend API to inspect the hash-chained event timeline and
          documented material records.
        </p>
        <div className="rounded-lg border border-terracotta/30 bg-terracotta/10 p-3 text-xs text-charcoal/80">
          <strong>Important notice:</strong> A QR code verifies the integrity of
          this digital record; it does not by itself prove physical authenticity
          against cloning.
        </div>
        <Link
          href="/passport"
          className="inline-block text-sm font-medium text-forest underline underline-offset-4"
        >
          ← Back to Digital Product Passport
        </Link>
      </Card>
    </main>
  );
}
