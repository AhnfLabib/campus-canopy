"use client";

export function Legend() {
  return (
    <div className="mt-4 border-t border-[color:var(--bark2)] pt-3 text-[11px]">
      <p className="mb-2 font-mono uppercase tracking-wide text-[color:var(--sage)]">
        Legend
      </p>
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <span
            className="inline-block rounded-full"
            style={{
              width: 10,
              height: 10,
              backgroundColor: "#52B788",
            }}
          />
          <span>Native</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="inline-block rounded-full"
            style={{
              width: 10,
              height: 10,
              backgroundColor: "#E07A3A",
            }}
          />
          <span>Non-Native</span>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <span
            className="inline-block rounded-full bg-[color:var(--leaf)]"
            style={{ width: 10, height: 10 }}
          />
          <span>Small</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="inline-block rounded-full bg-[color:var(--leaf)]"
            style={{ width: 16, height: 16 }}
          />
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="inline-block rounded-full bg-[color:var(--leaf)]"
            style={{ width: 24, height: 24 }}
          />
          <span>Large</span>
        </div>
      </div>
    </div>
  );
}

