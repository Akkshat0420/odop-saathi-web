import { ClusterPlanner } from "@/components/tools/cluster-planner";
import { FairPricingCalculator } from "@/components/tools/fair-pricing-calculator";

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
          Decision-Support Toolkit
        </p>
        <h1 className="mt-1 text-3xl font-semibold text-forest">
          Fair Pricing & Cluster Collaboration
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/75">
          Practical planning calculators designed to help artisans cost products
          transparently and help craft clusters coordinate bulk orders without
          unverified commitments.
        </p>
      </div>
      <FairPricingCalculator />
      <ClusterPlanner />
    </main>
  );
}
