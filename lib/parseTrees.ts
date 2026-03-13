import Papa from "papaparse";
import fs from "fs";
import path from "path";

export type Tree = {
  id: number;
  lat: number;
  lng: number;
  species: string;
  scientificName: string;
  native: boolean;
  size: "S" | "M" | "L";
  dbh: number;
  condition: string;
  location: string;
  waypoint: number;
};

type RawTreeRow = {
  FID: string;
  Latitude: string;
  Longitude: string;
  Species: string;
  SciName: string;
  Native: string;
  Size: string;
  DBH_m: string;
  Condition: string;
  Location: string;
  Waypoint: string;
};

const ROOT_TREES_CSV_PATH = path.join(
  process.cwd(),
  "public",
  "data",
  "trees.csv",
);

const LEGACY_TREES_CSV_PATH = path.join(
  process.cwd(),
  "campus-canopy-map",
  "public",
  "data",
  "trees.csv",
);

const TREES_CSV_PATH = fs.existsSync(LEGACY_TREES_CSV_PATH)
  ? LEGACY_TREES_CSV_PATH
  : ROOT_TREES_CSV_PATH;

function normalizeSize(raw: string): "S" | "M" | "L" {
  const val = raw.trim().toUpperCase();
  if (val.startsWith("S")) return "S";
  if (val.startsWith("M")) return "M";
  if (val.startsWith("L")) return "L";
  return "M";
}

function normalizeNative(raw: string): boolean {
  const val = raw.trim().toLowerCase();
  return val === "yes" || val === "y" || val === "native";
}

let cachedTrees: Tree[] | null = null;

export function getTrees(): Tree[] {
  if (cachedTrees) return cachedTrees;

  const csv = fs.readFileSync(TREES_CSV_PATH, "utf8");

  const result = Papa.parse<RawTreeRow>(csv, {
    header: true,
    skipEmptyLines: true,
  });

  const rows = (result.data ?? []) as RawTreeRow[];

  const trees: Tree[] = rows.map((row: RawTreeRow, index: number) => {
    const id = Number(row.FID ?? index);
    const lat = Number(row.Latitude);
    const lng = Number(row.Longitude);
    const dbh = Number(row.DBH_m);
    const waypoint = Number(row.Waypoint);

    return {
      id: Number.isNaN(id) ? index : id,
      lat,
      lng,
      species: row.Species?.trim() ?? "",
      scientificName: row.SciName?.trim() ?? "",
      native: normalizeNative(row.Native ?? ""),
      size: normalizeSize(row.Size ?? ""),
      dbh: Number.isNaN(dbh) ? 0 : dbh,
      condition: row.Condition?.trim() ?? "",
      location: row.Location?.trim() ?? "",
      waypoint: Number.isNaN(waypoint) ? index : waypoint,
    };
  });

  cachedTrees = trees;
  return trees;
}

