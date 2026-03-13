"use client";

import type { ViewMode } from "./MapView";
import type { OriginFilter, SizeFilter } from "@/lib/treeUtils";

type ToggleProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

function PillButton({ label, active, onClick }: ToggleProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs font-mono transition-colors ${
        active
          ? "bg-[color:var(--sun)] text-black"
          : "border border-[color:var(--sage)] text-[color:var(--cream)]"
      }`}
    >
      {label}
    </button>
  );
}

type Props = {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sizeFilter: SizeFilter;
  onSizeFilterChange: (size: SizeFilter) => void;
  originFilter: OriginFilter;
  onOriginFilterChange: (origin: OriginFilter) => void;
};

export function FilterControls({
  viewMode,
  onViewModeChange,
  sizeFilter,
  onSizeFilterChange,
  originFilter,
  onOriginFilterChange,
}: Props) {
  return (
    <div className="space-y-4 text-xs">
      <div>
        <p className="mb-2 font-mono uppercase tracking-wide text-[color:var(--sage)]">
          View
        </p>
        <div className="flex flex-wrap gap-2">
          <PillButton
            label="Zones"
            active={viewMode === "zones"}
            onClick={() => onViewModeChange("zones")}
          />
          <PillButton
            label="Trees"
            active={viewMode === "trees"}
            onClick={() => onViewModeChange("trees")}
          />
          <PillButton
            label="Both"
            active={viewMode === "both"}
            onClick={() => onViewModeChange("both")}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 font-mono uppercase tracking-wide text-[color:var(--sage)]">
          Size
        </p>
        <div className="flex flex-wrap gap-2">
          <PillButton
            label="All"
            active={sizeFilter === "all"}
            onClick={() => onSizeFilterChange("all")}
          />
          <PillButton
            label="Small"
            active={sizeFilter === "S"}
            onClick={() => onSizeFilterChange("S")}
          />
          <PillButton
            label="Medium"
            active={sizeFilter === "M"}
            onClick={() => onSizeFilterChange("M")}
          />
          <PillButton
            label="Large"
            active={sizeFilter === "L"}
            onClick={() => onSizeFilterChange("L")}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 font-mono uppercase tracking-wide text-[color:var(--sage)]">
          Origin
        </p>
        <div className="flex flex-wrap gap-2">
          <PillButton
            label="All"
            active={originFilter === "all"}
            onClick={() => onOriginFilterChange("all")}
          />
          <PillButton
            label="Native"
            active={originFilter === "native"}
            onClick={() => onOriginFilterChange("native")}
          />
          <PillButton
            label="Non-Native"
            active={originFilter === "nonnative"}
            onClick={() => onOriginFilterChange("nonnative")}
          />
        </div>
      </div>
    </div>
  );
}

