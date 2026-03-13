"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";
import type { Tree } from "@/lib/parseTrees";
import type { Zone } from "@/lib/zones";
import type { ZoneStats } from "@/lib/treeUtils";
import { TreeMarker } from "./TreeMarker";
import { ZoneMarker } from "./ZoneMarker";

export type ViewMode = "zones" | "trees" | "both";

type Props = {
  trees: Tree[];
  zones: Zone[];
  zoneStats: ZoneStats[];
  viewMode: ViewMode;
  selectedZoneName: string | null;
  onZoneSelect?: (zoneName: string) => void;
};

export function MapView({
  trees,
  zones,
  zoneStats,
  viewMode,
  selectedZoneName,
  onZoneSelect,
}: Props) {
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    if (!selectedZoneName) return;
    const zone = zones.find((z) => z.name === selectedZoneName);
    if (zone && mapRef.current) {
      mapRef.current.flyTo([zone.lat, zone.lng], 18, {
        duration: 0.8,
      });
    }
  }, [selectedZoneName, zones]);

  const showZones = viewMode === "zones" || viewMode === "both";
  const showTrees = viewMode === "trees" || viewMode === "both";

  return (
    <MapContainer
      center={[39.6393, -86.8633]}
      zoom={17}
      className="h-full w-full"
      ref={mapRef}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {showTrees &&
        trees.map((tree) => <TreeMarker key={tree.id} tree={tree} />)}

      {showZones &&
        zoneStats.map((stats) => (
          <ZoneMarker
            key={stats.zone.name}
            zone={stats.zone}
            stats={stats}
            isActive={stats.zone.name === selectedZoneName}
            onClick={() => onZoneSelect?.(stats.zone.name)}
          />
        ))}
    </MapContainer>
  );
}

