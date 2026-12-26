import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function AdminPlaceholderPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Badge variant="gold">Scheduled for Phase 9</Badge>
      <h1 className="mt-4 text-3xl font-semibold text-forest">
        ODOP Administration & District Intelligence
      </h1>
      <p className="mt-2 font-devanagari text-base text-terracotta">ओडीओपी प्रशासन</p>
      <Card className="mt-6">
        <p className="text-sm leading-relaxed text-charcoal/85">
          This route group is reserved for platform, district, and cluster
          administrators. Access will be strictly RBAC-enforced once Phase 2
          authentication and permission infrastructure is implemented.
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
