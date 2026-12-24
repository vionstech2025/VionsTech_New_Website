"use client";

import { useState, type ReactNode } from "react";
import { cx } from "./ui";

type Filter = { key: string; label: string };

/** One even grid of all models, with buttons that narrow it to one category */
export function OasisFilterGrid({
  filters,
  cards,
}: {
  filters: Filter[];
  cards: { key: string; category: string; node: ReactNode }[];
}) {
  const [active, setActive] = useState("all");
  const all: Filter = { key: "all", label: "All models" };
  const count = (k: string) => (k === "all" ? cards.length : cards.filter((c) => c.category === k).length);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="mb-6 flex flex-wrap gap-2">
        {[all, ...filters].map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={active === f.key}
            onClick={() => setActive(f.key)}
            className={cx(
              "cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition",
              active === f.key
                ? "border-brand bg-brand text-white"
                : "border-line bg-card text-ink-2 hover:border-brand hover:text-brand",
            )}
          >
            {f.label} <span className={active === f.key ? "opacity-80" : "text-muted"}>({count(f.key)})</span>
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards
          .filter((c) => active === "all" || c.category === active)
          .map((c) => (
            <div key={c.key} className="flex [&>*]:flex-1">
              {c.node}
            </div>
          ))}
      </div>
    </>
  );
}
