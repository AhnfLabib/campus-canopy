"use client";

import type { ZoneStats } from "@/lib/treeUtils";

type Props = {
  zones: ZoneStats[];
  selectedZoneName: string | null;
  onSelectZone: (zoneName: string) => void;
};

export function ZoneList({ zones, selectedZoneName, onSelectZone }: Props) {
  const maxCount = zones.reduce(
    (max, z) => (z.treeCount > max ? z.treeCount : max),
    0,
  );

  return (
    <div className="mt-4 flex-1 overflow-y-auto pr-2 text-xs">
      <p className="mb-2 font-mono uppercase tracking-wide text-[color:var(--sage)]">
        Zones
      </p>
      <div className="space-y-2">
        {zones.map((z) => {
          const isActive = z.zone.name === selectedZoneName;
          const widthPct =
            maxCount === 0 ? 0 : Math.max(8, (z.treeCount / maxCount) * 100);

          return (
            <button
              key={z.zone.name}
              type="button"
              onClick={() => onSelectZone(z.zone.name)}
              className={`w-full rounded-md border border-transparent px-3 py-2 text-left transition-colors ${
                isActive
                  ? "border-[color:var(--sun)] bg-[color:var(--bark2)]"
                  : "bg-transparent hover:bg-[color:var(--bark2)]/70"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="heading-font text-sm text-[color:var(--cream)]">
                  {z.zone.name}
                </span>
                <span className="font-mono text-[11px] text-[color:var(--sage)]">
                  {z.treeCount} trees • {z.speciesCount} spp.
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-[color:var(--bark2)]">
                <div
                  className="h-1.5 rounded-full bg-[color:var(--leaf)]"
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

