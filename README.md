# Cursor Prompt: DePauw Campus Canopy Survey — Interactive Web Map

## Project Overview

Build a **production-ready, publishable interactive web map** for the DePauw University Campus Canopy Survey (2021). The app plots **658 GPS-located trees** across 13 campus zones on a real map background, with full filtering, per-tree popups, and zone-level summaries.

---

## Stack

- **Framework**: Next.js 14 (App Router)
- **Map library**: [react-leaflet](https://react-leaflet.js.org/) v4 + Leaflet v1.9
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Data**: Static JSON (no backend needed)

> **Why this stack?** Next.js gives you easy Vercel deployment, SSR for fast initial load, and a clean project structure. React-Leaflet integrates cleanly with React's component model. Tailwind keeps the custom dark UI consistent without fighting a component library.

---

## Data Files

Place both CSV files in `/public/data/`:

### 1. `/public/data/trees.csv`
The GPS coordinate file. Key columns:
```
FID, Header, Name, Type, Latitude, Longitude, Position, Altitude,
GPS_unit, Waypoint, Location, TagNum, Species, SciName, Native,
Size, DBH_m, Forked, NumTrunks, Condition, Circumf_cm, Circumf_m, ObjectID
```
- **658 rows** (one per tree)
- `Latitude` / `Longitude`: decimal degrees, WGS84 (e.g. `39.63899`, `-86.86413`)
- `Native`: `"yes"` or `"no"`
- `Size`: `"S"`, `"M"`, `"L"` (normalize — some rows have lowercase `"s"`, `"m"`, `"SS"` → treat all as S/M/L)
- `Location`: zone name (13 unique values — see zone list below)

### 2. `/public/data/survey.csv`
Supplementary species/size/condition data keyed by `GPS_Unit` + `New_WP` (waypoint). Use this to enrich tree popups if needed. The trees.csv already contains the fields you need for the core map.

### Zone Names (13 total, exact strings from the data):
```
Academic Quad, Addministration, CDI, GCPA, Hoover/East College,
Julian, Olin, Peeler, Pulliam, South Quad, Studabaker, Ubben, academic/ Roy
```

---

## Data Processing

Create a utility at `/lib/parseTrees.ts` that:
1. Fetches and parses `trees.csv` at build time using `papaparse`
2. Normalizes `Size` to `"S" | "M" | "L"`
3. Normalizes `Native` to boolean
4. Returns a typed `Tree[]` array

```typescript
export type Tree = {
  id: number;
  lat: number;
  lng: number;
  species: string;
  scientificName: string;
  native: boolean;
  size: "S" | "M" | "L";
  dbh: number;         // DBH_m as float
  condition: string;
  location: string;
  waypoint: number;
};
```

Parse at build time in `app/page.tsx` using `getStaticProps` equivalent (or just import + parse inline as a module-level constant if using App Router — the CSV is small enough at ~100KB).

---

## Zone Anchor Coordinates

These are the center-point coordinates for each zone bubble (geocoded from building locations). Hard-code these in `/lib/zones.ts`:

```typescript
export const ZONES = [
  { name: "Hoover/East College", lat: 39.63949, lng: -86.86213 },
  { name: "GCPA",                lat: 39.63789, lng: -86.86172 },
  { name: "Olin",                lat: 39.63920, lng: -86.86362 },
  { name: "Ubben",               lat: 39.63980, lng: -86.86450 },
  { name: "Julian",              lat: 39.63875, lng: -86.86255 },
  { name: "South Quad",          lat: 39.63780, lng: -86.86300 },
  { name: "Academic Quad",       lat: 39.64100, lng: -86.86330 },
  { name: "Studabaker",          lat: 39.63950, lng: -86.86100 },
  { name: "Pulliam",             lat: 39.63765, lng: -86.86036 },
  { name: "academic/ Roy",       lat: 39.64085, lng: -86.86376 },
  { name: "Addministration",     lat: 39.63943, lng: -86.86349 },
  { name: "Peeler",              lat: 39.63878, lng: -86.86504 },
  { name: "CDI",                 lat: 39.63922, lng: -86.86509 },
];
```

---

## App Architecture

```
/app
  page.tsx              ← Main page, loads data, renders layout
  layout.tsx            ← Global font imports, metadata
/components
  MapView.tsx           ← The main map component (client-side, dynamic import)
  TreeMarker.tsx        ← Individual tree dot marker
  ZoneMarker.tsx        ← Zone bubble marker with count
  TreePopup.tsx         ← Popup content for a single tree
  Sidebar.tsx           ← Right panel: view toggle, filters, zone list
  FilterControls.tsx    ← Size + native/non-native filter buttons
  ZoneList.tsx          ← Scrollable list of zones with bar charts
  Legend.tsx            ← Color key panel
/lib
  parseTrees.ts         ← CSV parsing + type definitions
  zones.ts              ← Zone anchor coordinates
  treeUtils.ts          ← Helper functions (color, size, filter)
/public/data
  trees.csv
  survey.csv
```

> **Important**: Leaflet requires `window` and cannot SSR. Wrap `MapView` in `next/dynamic` with `{ ssr: false }`.

---

## Visual Design

### Color Palette (use CSS variables in `globals.css`)

```css
:root {
  --bark: #1E1208;
  --bark2: #2C1A0E;
  --moss: #3B5E3A;
  --sage: #7A9E7A;
  --canopy: #4A7C59;
  --leaf: #8DC87A;
  --sun: #D4A843;
  --cream: #F5EFE0;
  --native: #52B788;
  --nonnative: #E07A3A;
}
```

### Typography
- **Display / headings**: `Playfair Display` (Google Fonts) — used for zone names, popup titles, stat numbers
- **Monospace / labels**: `DM Mono` — used for counts, filter buttons, legend labels
- **Body**: `DM Sans` — used for descriptions and sidebar text

### Map Tile Style
Apply a CSS filter to the Leaflet tile layer to desaturate and warm the basemap, making the colored tree markers pop:
```css
.leaflet-tile-pane {
  filter: saturate(0.65) brightness(0.88) sepia(0.2);
}
```
Use OpenStreetMap tiles: `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`

### Initial Map View
- Center: `[39.6393, -86.8633]`
- Zoom: `17`

---

## Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER: Title + 4 summary stats (658 trees, etc.)  │
├────────────────────────────────────┬────────────────┤
│                                    │  SIDEBAR        │
│           MAP (flex-1)             │  - View toggle  │
│                                    │  - Filters      │
│                                    │  - Zone list    │
│                                    │  - Legend       │
└────────────────────────────────────┴────────────────┘
```

- Full viewport height (`100vh`), no scroll on the outer layout
- Sidebar width: `300px`, fixed
- Map takes all remaining space

---

## Features

### 1. View Modes (toggle in sidebar)
Three modes controlled by a `viewMode` state:

| Mode | What renders |
|------|-------------|
| `"zones"` | Zone bubbles only (default) |
| `"trees"` | Individual tree dots only |
| `"both"` | Both overlaid |

### 2. Zone Bubble Markers (`ZoneMarker.tsx`)
- Rendered as `L.divIcon` circular divs
- **Size** scales with filtered tree count: `count >= 100` → 44px, `>= 60` → 36px, `>= 30` → 28px, `>= 15` → 22px, else 18px
- **Color** reflects native percentage of that zone's trees:
  - ≥ 85% native → `#1B5E3B`
  - ≥ 65% → `#3A7A55`
  - ≥ 45% → `#8B6914`
  - else → `#9A3A10`
- Shows the **count** as text inside the circle
- Clicking a zone bubble: fly map to that zone at zoom 18, highlight zone in sidebar

### 3. Individual Tree Markers (`TreeMarker.tsx`)
- Also rendered as `L.divIcon` circular dots
- **Size** by `Size` class: S → 10px diameter, M → 16px, L → 24px
- **Color**: native → `#52B788`, non-native → `#E07A3A`
- Hover state: scale up 2x via CSS transform, white border
- Click → open `TreePopup`

### 4. Tree Popup (`TreePopup.tsx`)
Dark-themed, 240px wide. Show:
- Species common name (Playfair Display, amber)
- Scientific name (italic, sage)
- Zone, Size (Small/Medium/Large), DBH in meters, Condition
- Native / Non-Native badge (colored pill)
- Size class badge

### 5. Filters
Two independent filters that update both map markers and sidebar counts in real time:

**Size filter**: All | Small | Medium | Large
**Origin filter**: All | Native | Non-Native

Pill-style toggle buttons. Active state uses filled background. Inactive is transparent with a subtle border.

### 6. Sidebar Zone List
- Scrollable list of all 13 zones
- Each row: zone name, tree count (filtered), horizontal bar (proportional to max zone count), species count
- Click row → same behavior as clicking zone bubble on map
- Active/selected zone highlighted with left border accent

### 7. Legend
Compact grid at bottom of sidebar showing:
- Green dot → Native
- Orange dot → Non-Native
- Three dot sizes → Small / Medium / Large trees

---

## Key Implementation Notes

### Leaflet + Next.js SSR Fix
```typescript
// app/page.tsx or wherever MapView is used
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => <div className="flex-1 bg-[#1E1208] animate-pulse" />,
});
```

### Leaflet CSS Import
Add to `app/layout.tsx`:
```typescript
import "leaflet/dist/leaflet.css";
```

### DivIcon Gotcha
When using `L.divIcon`, always set `className: ""` to prevent Leaflet from adding its default white background/border styles.

### Marker Z-Index
Zone bubbles should render above tree dots. Use `zIndexOffset: 500` on zone markers, `zIndexOffset: 100` on tree markers.

### Performance
658 markers is fine for Leaflet without clustering. Do NOT add marker clustering — it breaks the individual tree experience. If performance becomes an issue at lower zoom levels, consider only rendering tree dots when zoom ≥ 17 and showing zone bubbles otherwise (tie this to `map.getZoom()` event).

### Filter State
Keep filter state in a top-level component (e.g., `page.tsx` or a `useFilterStore` Zustand store) and pass filtered trees down to both `MapView` and `Sidebar` so they stay in sync.

---

## Summary Stats (Header)

Hard-code these totals (derived from the dataset):
- **658** Trees
- **13** Zones
- **81** Species
- **74%** Native

---

## Deployment

Deploy to **Vercel** (zero-config with Next.js). The CSV files in `/public/data/` are served as static assets — no API routes or database needed.

---

## What NOT to Do

- Do not use Google Maps (requires API key, not needed here)
- Do not add marker clustering (ruins individual tree experience)
- Do not SSR the map component (Leaflet requires browser APIs)
- Do not use a heavy charting library for the sidebar bars (pure CSS widths are fine)
- Do not use `WidthType.PERCENTAGE` in any document generation (not relevant here but noted)
- Do not import Leaflet at the module level in any component that might be SSR'd — always inside a `useEffect` or behind `dynamic`

