"use client";

import { useState } from "react";

const MISSION =
  "This map documents DePauw University's 2021 Campus Canopy Survey. It aims to support stewardship, planning, and community awareness of the campus tree canopy and native species.";

export function AboutMission() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-3 rounded-md border border-[color:var(--bark2)] bg-[color:var(--bark2)]/50">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-mono uppercase tracking-wide text-[color:var(--sage)] hover:bg-[color:var(--bark2)]/80"
        aria-expanded={open}
      >
        <span>About this map</span>
        <span className="text-[color:var(--cream)]" aria-hidden>
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <p className="border-t border-[color:var(--bark2)] px-3 py-2 text-[11px] leading-relaxed text-[color:var(--cream)]/95">
          {MISSION}
        </p>
      )}
    </div>
  );
}
