"use client";

import { useState } from "react";
import { Calculator, Info } from "lucide-react";

export function FairPricingCalculator() {
  const [material, setMaterial] = useState(320);
  const [labourHours, setLabourHours] = useState(6);
  const [hourlyRate, setHourlyRate] = useState(85);
  const [packaging, setPackaging] = useState(40);
  const [overhead, setOverhead] = useState(60);
  const [marginPct, setMarginPct] = useState(20);

  const labourCost = labourHours * hourlyRate;
  const baseUnitCost = material + labourCost + packaging + overhead;
  const wholesaleSuggested = baseUnitCost * (1 + marginPct / 100);
  const retailLow = wholesaleSuggested * 1.35;
  const retailHigh = wholesaleSuggested * 1.65;

  return (
    <section className="rounded-2xl border border-forest/15 bg-white/95 p-6 shadow-xs">
      <div className="mb-5 flex items-center gap-2.5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-ivory">
          <Calculator className="h-5 w-5 text-gold" />
        </span>
        <div>
          <h2 className="text-lg font-semibold text-forest">
            Fair Pricing Intelligence
          </h2>
          <p className="text-xs text-charcoal/65">
            Transparent cost-plus decision-support calculator (INR per unit)
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "Material Cost (₹)", value: material, set: setMaterial },
          { label: "Labour Hours", value: labourHours, set: setLabourHours },
          { label: "Hourly Labour Rate (₹)", value: hourlyRate, set: setHourlyRate },
          { label: "Packaging Cost (₹)", value: packaging, set: setPackaging },
          { label: "Overhead (₹)", value: overhead, set: setOverhead },
          { label: "Desired Margin (%)", value: marginPct, set: setMarginPct },
        ].map((field) => (
          <label key={field.label} className="block space-y-1">
            <span className="text-xs font-medium text-charcoal/75">
              {field.label}
            </span>
            <input
              type="number"
              min={0}
              value={field.value}
              onChange={(e) => field.set(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-forest/20 bg-ivory/40 px-3 py-2 text-sm font-medium text-forest"
            />
          </label>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-sage/60 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-forest/75">
            Base Unit Cost
          </p>
          <p className="mt-1 text-2xl font-semibold text-forest">
            ₹{baseUnitCost.toFixed(0)}
          </p>
          <p className="mt-0.5 text-[11px] text-charcoal/65">
            Includes ₹{labourCost.toFixed(0)} labour
          </p>
        </div>
        <div className="rounded-xl bg-forest p-4 text-ivory">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
            Suggested Wholesale
          </p>
          <p className="mt-1 text-2xl font-semibold">
            ₹{wholesaleSuggested.toFixed(0)}
          </p>
          <p className="mt-0.5 text-[11px] text-ivory/75">
            With {marginPct}% artisan margin
          </p>
        </div>
        <div className="rounded-xl bg-terracotta/12 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
            Indicative Retail Range
          </p>
          <p className="mt-1 text-2xl font-semibold text-forest">
            ₹{retailLow.toFixed(0)}–₹{retailHigh.toFixed(0)}
          </p>
          <p className="mt-0.5 text-[11px] text-charcoal/65">
            Guide only (market varies)
          </p>
        </div>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs text-charcoal/70">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
        This calculator is a decision-support tool showing transparent arithmetic —
        not an official pricing authority or guaranteed market rate.
      </p>
    </section>
  );
}
