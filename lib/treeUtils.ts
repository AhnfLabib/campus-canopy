import type { Tree } from "./parseTrees";
import type { Zone } from "./zones";

export type SizeFilter = "all" | "S" | "M" | "L";
export type OriginFilter = "all" | "native" | "nonnative";

export function getSizeClass(size: string): "S" | "M" | "L" {
  const val = size.trim().toUpperCase();
  if (val.startsWith("S")) return "S";
  if (val.startsWith("M")) return "M";
  if (val.startsWith("L")) return "L";
  return "M";
}

export function filterTrees(
  trees: Tree[],
  sizeFilter: SizeFilter,
  originFilter: OriginFilter,
): Tree[] {
  return trees.filter((tree) => {
    if (sizeFilter !== "all" && tree.size !== sizeFilter) return false;
    if (originFilter === "native" && !tree.native) return false;
    if (originFilter === "nonnative" && tree.native) return false;
    return true;
  });
}

export type ZoneStats = {
  zone: Zone;
  treeCount: number;
  nativeCount: number;
  speciesCount: number;
  nativePercent: number;
};

export function computeZoneStats(trees: Tree[], zones: Zone[]): ZoneStats[] {
  return zones.map((zone) => {
    const inZone = trees.filter((t) => t.location === zone.name);
    const treeCount = inZone.length;
    const nativeCount = inZone.filter((t) => t.native).length;
    const speciesSet = new Set(inZone.map((t) => t.species));
    const speciesCount = speciesSet.size;
    const nativePercent =
      treeCount === 0 ? 0 : Math.round((nativeCount / treeCount) * 100);

    return {
      zone,
      treeCount,
      nativeCount,
      speciesCount,
      nativePercent,
    };
  });
}

export function getZoneBubbleColor(nativePercent: number): string {
  if (nativePercent >= 85) return "#1B5E3B";
  if (nativePercent >= 65) return "#3A7A55";
  if (nativePercent >= 45) return "#8B6914";
  return "#9A3A10";
}

export function getZoneBubbleSize(count: number): number {
  if (count >= 100) return 44;
  if (count >= 60) return 36;
  if (count >= 30) return 28;
  if (count >= 15) return 22;
  return 18;
}

