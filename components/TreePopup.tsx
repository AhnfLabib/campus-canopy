"use client";

import { Popup } from "react-leaflet";
import type { Tree } from "@/lib/parseTrees";

type Props = {
  tree: Tree;
};

function sizeLabel(size: Tree["size"]): string {
  if (size === "S") return "Small";
  if (size === "M") return "Medium";
  return "Large";
}

export function TreePopup({ tree }: Props) {
  return (
    <Popup>
      <div className="w-60 rounded-lg bg-[color:var(--bark2)] p-3 text-sm text-[color:var(--cream)] shadow-lg">
        <h3 className="heading-font text-base font-semibold text-[color:var(--sun)]">
          {tree.species || "Unknown species"}
        </h3>
        <p className="mt-0.5 text-xs italic text-[color:var(--sage)]">
          {tree.scientificName || "Scientific name unavailable"}
        </p>

        <div className="mt-2 space-y-1 text-xs">
          <p>
            <span className="font-semibold">Zone:</span> {tree.location}
          </p>
          <p>
            <span className="font-semibold">Size:</span> {sizeLabel(tree.size)}
          </p>
          <p>
            <span className="font-semibold">DBH:</span> {tree.dbh.toFixed(2)} m
          </p>
          <p>
            <span className="font-semibold">Condition:</span> {tree.condition}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              tree.native
                ? "bg-[color:var(--native)] text-black"
                : "bg-[color:var(--nonnative)] text-black"
            }`}
          >
            {tree.native ? "Native" : "Non-Native"}
          </span>
          <span className="rounded-full bg-[color:var(--canopy)] px-2 py-0.5 text-[10px] font-semibold text-[color:var(--cream)]">
            {tree.size === "S"
              ? "Small"
              : tree.size === "M"
                ? "Medium"
                : "Large"}{" "}
            tree
          </span>
        </div>
      </div>
    </Popup>
  );
}

