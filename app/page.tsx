import { getTrees } from "@/lib/parseTrees";
import { ZONES } from "@/lib/zones";
import {
  computeZoneStats,
} from "@/lib/treeUtils";
import { MainClient } from "@/components/MainClient";

const ALL_TREES = getTrees();
const ALL_ZONE_STATS = computeZoneStats(ALL_TREES, ZONES);

export default function Home() {
  return (
    <main className="flex h-screen flex-col">
      <header className="border-b border-[color:var(--bark2)] bg-[color:var(--bark)] px-6 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="heading-font text-2xl font-semibold text-[color:var(--cream)]">
              DePauw Tree Map — Campus Canopy Survey 2021
            </h1>
            <p className="mt-1 text-xs text-[color:var(--sage)]">
              2021 GPS-located trees across 13 campus zones.
            </p>
            <p className="mt-0.5 text-[11px] text-[color:var(--sage)]/90">
              Map by Ahnaf Labib
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
            <Stat label="Trees" value="658" />
            <Stat label="Zones" value="13" />
            <Stat label="Species" value="81" />
            <Stat label="Native" value="74%" />
          </div>
        </div>
      </header>
      <MainClient trees={ALL_TREES} />
    </main>
  );
}

type StatProps = {
  label: string;
  value: string;
};

function Stat({ label, value }: StatProps) {
  return (
    <div className="rounded-md bg-[color:var(--bark2)] px-3 py-2">
      <div className="heading-font text-lg font-semibold text-[color:var(--sun)]">
        {value}
      </div>
      <div className="font-mono text-[10px] uppercase tracking-wide text-[color:var(--sage)]">
        {label}
      </div>
    </div>
  );
}

