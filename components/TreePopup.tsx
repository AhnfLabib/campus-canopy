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

function speciesWikiUrl(scientificName: string | undefined): string | null {
  const name = scientificName?.trim();
  if (!name || name === "Scientific name unavailable") return null;
  const slug = name.replace(/\s+/g, "_");
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(slug)}`;
}

export function TreePopup({ tree }: Props) {
  const wikiUrl = speciesWikiUrl(tree.scientificName);
  const displaySpecies = tree.species || "Unknown species";
  const displayScientific = tree.scientificName || "Scientific name unavailable";

  return (
    <Popup>
      <div className="w-60 rounded-lg bg-[color:var(--bark2)] p-3 text-sm text-[color:var(--cream)] shadow-lg">
        <h3 className="heading-font text-base font-semibold text-[color:var(--sun)]">
          {displaySpecies}
        </h3>
        <p className="mt-0.5 text-xs italic text-[color:var(--sage)]">
          {wikiUrl ? (
            <a
              href={wikiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[color:var(--sage)]/40 underline-offset-1 hover:decoration-[color:var(--sage)]"
              aria-label={`Open Wikipedia for ${displayScientific}`}
            >
              {displayScientific}
            </a>
          ) : (
            displayScientific
          )}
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

