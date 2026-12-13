"use client";

import { useState } from "react";
import { Label } from "./ui";

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

/** Bottles / PET / litres a year for a given daily usage (500 ml and 12 g PET per bottle) */
export function WaterCalculator() {
  const [litresPerDay, setLitresPerDay] = useState(200);
  const perYear = litresPerDay * 365;
  const bottles = perYear / 0.5;

  const results = [
    [fmt(bottles), "bottles avoided per year"],
    [fmt(bottles * 0.012), "kg of PET plastic not produced"],
    [fmt(perYear), "litres served per year"],
  ];

  return (
    <div className="grid items-center gap-7 rounded-[20px] border border-line bg-card p-8 shadow-card md:grid-cols-[1fr_1.2fr]">
      <div>
        <Label>Water dispensed per day</Label>
        <div className="font-display text-[38px] font-bold">{litresPerDay} litres</div>
        <input
          type="range"
          min={20}
          max={800}
          step={10}
          value={litresPerDay}
          onChange={(e) => setLitresPerDay(Number(e.target.value))}
          aria-label="Litres per day"
          className="mt-3.5 mb-1.5 w-full accent-brand"
        />
        <p className="mt-3 text-[13px] text-muted">
          A busy airport bottle filler does 150–600 litres a day. An office floor, 30–80.
        </p>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-3" aria-live="polite">
        {results.map(([value, label]) => (
          <div key={label} className="rounded-[14px] border border-line bg-paper p-[18px]">
            <b className="block font-display text-[26px]">{value}</b>
            <span className="text-[13.5px] text-muted">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
