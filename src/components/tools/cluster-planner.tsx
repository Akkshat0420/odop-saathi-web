"use client";

import { useState } from "react";
import { Layers, Plus, Trash2 } from "lucide-react";

interface ClusterMember {
  id: number;
  name: string;
  capacity: number;
}

export function ClusterPlanner() {
  const [targetQty, setTargetQty] = useState(1000);
  const [members, setMembers] = useState<ClusterMember[]>([
    { id: 1, name: "Chowk Artisan Group A", capacity: 350 },
    { id: 2, name: "Kakori Women SHG B", capacity: 400 },
    { id: 3, name: "Malihabad Workshop C", capacity: 250 },
  ]);

  const totalCapacity = members.reduce((sum, m) => sum + m.capacity, 0);
  const surplus = totalCapacity - targetQty;

  function addMember() {
    setMembers((prev) => [
      ...prev,
      { id: Date.now(), name: `Cluster Group ${prev.length + 1}`, capacity: 150 },
    ]);
  }

  return (
    <section className="rounded-2xl border border-forest/15 bg-white/95 p-6 shadow-xs">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta text-ivory">
            <Layers className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-forest">
              Cluster Collaboration Planner
            </h2>
            <p className="text-xs text-charcoal/65">
              Plan collective fulfilment for large orders across declared group capacities
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={addMember}
          className="inline-flex items-center gap-1.5 rounded-lg border border-forest/20 bg-ivory px-3 py-1.5 text-xs font-semibold text-forest hover:bg-sage/60"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Group
        </button>
      </div>

      <div className="mb-4 max-w-xs">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-charcoal/75">
            Target Bulk Order Quantity (units)
          </span>
          <input
            type="number"
            min={1}
            value={targetQty}
            onChange={(e) => setTargetQty(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-xl border border-forest/20 bg-ivory/40 px-3 py-2 text-sm font-semibold text-forest"
          />
        </label>
      </div>

      <div className="space-y-2.5">
        {members.map((m) => {
          const sharePct =
            totalCapacity > 0 ? (m.capacity / totalCapacity) * 100 : 0;
          const suggestedAllocation = Math.round(
            (m.capacity / (totalCapacity || 1)) * targetQty
          );
          return (
            <div
              key={m.id}
              className="grid items-center gap-3 rounded-xl border border-forest/10 bg-ivory/55 p-3 sm:grid-cols-12"
            >
              <input
                value={m.name}
                onChange={(e) =>
                  setMembers((prev) =>
                    prev.map((row) =>
                      row.id === m.id ? { ...row, name: e.target.value } : row
                    )
                  )
                }
                className="rounded-lg border border-forest/15 bg-white px-2.5 py-1.5 text-xs font-medium text-charcoal sm:col-span-5"
              />
              <input
                type="number"
                min={0}
                value={m.capacity}
                onChange={(e) =>
                  setMembers((prev) =>
                    prev.map((row) =>
                      row.id === m.id
                        ? { ...row, capacity: Math.max(0, Number(e.target.value) || 0) }
                        : row
                    )
                  )
                }
                className="rounded-lg border border-forest/15 bg-white px-2.5 py-1.5 text-xs text-forest sm:col-span-3"
              />
              <p className="text-xs font-semibold text-forest sm:col-span-3">
                Alloc: {suggestedAllocation} ({sharePct.toFixed(0)}%)
              </p>
              <button
                type="button"
                aria-label="Remove group"
                onClick={() =>
                  setMembers((prev) => prev.filter((row) => row.id !== m.id))
                }
                className="justify-self-end text-charcoal/45 hover:text-terracotta sm:col-span-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div
        className={`mt-5 rounded-xl px-4 py-3 text-xs font-medium ${
          surplus >= 0
            ? "bg-sage text-forest"
            : "bg-terracotta/15 text-terracotta"
        }`}
      >
        Declared Cluster Capacity: <strong>{totalCapacity} units</strong> ·{" "}
        {surplus >= 0
          ? `Ready to fulfil ${targetQty} units (+${surplus} buffer).`
          : `Capacity shortfall of ${Math.abs(surplus)} units — add more groups.`}
        <span className="mt-1 block text-[11px] font-normal opacity-80">
          Illustrative planning tool only. No artisan is committed without explicit consent.
        </span>
      </div>
    </section>
  );
}
