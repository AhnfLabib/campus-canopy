"use client";

import type { ViewMode } from "./MapView";
import type { OriginFilter, SizeFilter, ZoneStats } from "@/lib/treeUtils";
import { AboutMission } from "./AboutMission";
import { FilterControls } from "./FilterControls";
import { ZoneList } from "./ZoneList";
import { Legend } from "./Legend";

type Props = {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sizeFilter: SizeFilter;
  onSizeFilterChange: (size: SizeFilter) => void;
  originFilter: OriginFilter;
  onOriginFilterChange: (origin: OriginFilter) => void;
  zoneStats: ZoneStats[];
  selectedZoneName: string | null;
  onSelectZone: (zoneName: string) => void;
};

export function Sidebar({
  viewMode,
  onViewModeChange,
  sizeFilter,
  onSizeFilterChange,
  originFilter,
  onOriginFilterChange,
  zoneStats,
  selectedZoneName,
  onSelectZone,
}: Props) {
  return (
    <aside className="flex h-full w-[300px] flex-col border-l border-[color:var(--bark2)] bg-[color:var(--bark)] px-4 py-4 overflow-y-hidden">
      <AboutMission />
      <FilterControls
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        sizeFilter={sizeFilter}
        onSizeFilterChange={onSizeFilterChange}
        originFilter={originFilter}
        onOriginFilterChange={onOriginFilterChange}
      />
      <ZoneList
        zones={zoneStats}
        selectedZoneName={selectedZoneName}
        onSelectZone={onSelectZone}
      />
      <Legend />
    </aside>
  );
}

