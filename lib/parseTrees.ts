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

const ROOT_TREES_CSV_PATH = path.join(process.cwd(), "public", "data", "trees.csv");
const LEGACY_TREES_CSV_PATH = path.join(
  process.cwd(),
  "campus-canopy-map",
  "public",
  "data",
  "trees.csv",
);

function readBestTreesCsv(): string {
  const candidates: string[] = [];

  if (fs.existsSync(ROOT_TREES_CSV_PATH)) {
    candidates.push(ROOT_TREES_CSV_PATH);
  }
  if (fs.existsSync(LEGACY_TREES_CSV_PATH)) {
    candidates.push(LEGACY_TREES_CSV_PATH);
  }

  if (candidates.length === 0) {
    throw new Error("trees.csv not found in expected locations");
  }

  if (candidates.length === 1) {
    return fs.readFileSync(candidates[0], "utf8");
  }

  // If both files exist, pick the one with more lines (the full dataset).
  const [firstPath, secondPath] = candidates;
  const firstCsv = fs.readFileSync(firstPath, "utf8");
  const secondCsv = fs.readFileSync(secondPath, "utf8");

  const firstLines = firstCsv.split("\n").length;
  const secondLines = secondCsv.split("\n").length;

  return firstLines >= secondLines ? firstCsv : secondCsv;
}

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

function normalizeLocation(raw: string): string {
  const loc = raw?.trim() ?? "";
  if (loc === "Addministration") return "Administration";
  return loc;
}

let cachedTrees: Tree[] | null = null;

export function getTrees(): Tree[] {
  if (cachedTrees) return cachedTrees;

  const csv = readBestTreesCsv();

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
      location: normalizeLocation(row.Location ?? ""),
      waypoint: Number.isNaN(waypoint) ? index : waypoint,
    };
  });

  cachedTrees = trees;
  return trees;
}

