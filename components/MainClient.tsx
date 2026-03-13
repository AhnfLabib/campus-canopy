"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { Tree } from "@/lib/parseTrees";
import { ZONES } from "@/lib/zones";
import {
  computeZoneStats,
  filterTrees,
  type OriginFilter,
  type SizeFilter,
} from "@/lib/treeUtils";
import type { ViewMode } from "./MapView";
import { Sidebar } from "./Sidebar";

const MapView = dynamic(() => import("./MapView").then((m) => m.MapView), {
  ssr: false,
  loading: () => (
    <div className="flex-1 bg-[color:var(--bark2)] animate-pulse" />
  ),
});

type Props = {
  trees: Tree[];
};

export function MainClient({ trees }: Props) {
  const [viewMode, setViewMode] = useState<ViewMode>("zones");
  const [sizeFilter, setSizeFilter] = useState<SizeFilter>("all");
  const [originFilter, setOriginFilter] = useState<OriginFilter>("all");
  const [selectedZoneName, setSelectedZoneName] = useState<string | null>(null);

  const filteredTrees = filterTrees(trees, sizeFilter, originFilter);
  const filteredZoneStats = computeZoneStats(filteredTrees, ZONES);

  return (
    <section className="flex flex-1 min-h-0">
      <div className="flex-1 min-h-0">
        <MapView
          trees={filteredTrees}
          zones={ZONES}
          zoneStats={filteredZoneStats}
          viewMode={viewMode}
          selectedZoneName={selectedZoneName}
          onZoneSelect={setSelectedZoneName}
        />
      </div>
      <Sidebar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        sizeFilter={sizeFilter}
        onSizeFilterChange={setSizeFilter}
        originFilter={originFilter}
        onOriginFilterChange={setOriginFilter}
        zoneStats={filteredZoneStats}
        selectedZoneName={selectedZoneName}
        onSelectZone={setSelectedZoneName}
      />
    </section>
  );
}

