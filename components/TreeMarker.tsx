"use client";

import L from "leaflet";
import { Marker } from "react-leaflet";
import type { Tree } from "@/lib/parseTrees";
import { TreePopup } from "./TreePopup";

type Props = {
  tree: Tree;
};

function getMarkerSize(size: Tree["size"]): number {
  if (size === "S") return 10;
  if (size === "M") return 16;
  return 24;
}

export function TreeMarker({ tree }: Props) {
  const diameter = getMarkerSize(tree.size);

  const icon = L.divIcon({
    className: "",
    iconSize: [diameter, diameter],
    html: `<div class="tree-marker" style="
      width:${diameter}px;
      height:${diameter}px;
      background-color:${tree.native ? "#52B788" : "#E07A3A"};
    "></div>`,
  });

  return (
    <Marker
      position={[tree.lat, tree.lng]}
      icon={icon}
      zIndexOffset={100}
    >
      <TreePopup tree={tree} />
    </Marker>
  );
}

