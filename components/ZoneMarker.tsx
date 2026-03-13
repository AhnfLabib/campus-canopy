"use client";

import L from "leaflet";
import { Marker } from "react-leaflet";
import type { Zone } from "@/lib/zones";
import type { ZoneStats } from "@/lib/treeUtils";
import { getZoneBubbleColor, getZoneBubbleSize } from "@/lib/treeUtils";

type Props = {
  zone: Zone;
  stats: ZoneStats;
  isActive: boolean;
  onClick: () => void;
};

export function ZoneMarker({ zone, stats, isActive, onClick }: Props) {
  const size = getZoneBubbleSize(stats.treeCount);
  const color = getZoneBubbleColor(stats.nativePercent);

  const icon = L.divIcon({
    className: "",
    iconSize: [size, size],
    html: `<div class="zone-marker" style="
      width:${size}px;
      height:${size}px;
      background-color:${color};
      border:${isActive ? "2px solid #F5EFE0" : "1px solid rgba(0,0,0,0.4)"};
      font-size:11px;
    ">
      ${stats.treeCount}
    </div>`,
  });

  return (
    <Marker
      position={[zone.lat, zone.lng]}
      icon={icon}
      zIndexOffset={500}
      eventHandlers={{
        click: () => onClick(),
      }}
    />
  );
}

