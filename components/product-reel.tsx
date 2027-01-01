"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { video } from "@/lib/media";
import { PRODUCTS } from "@/lib/site";
import { PauseIcon, PlayIcon } from "./icons";
import { cx } from "./ui";

/* One reel of all six product lines; each segment is [start s, end s] in the video. */
const SEGMENTS = [
  { start: 0, end: 7.28, tab: "Smart Touch", title: "Smart Touch Water Dispensing", note: "Cold · Normal · Hot on one touch screen", href: PRODUCTS.smartTouch.href },
  { start: 7.28, end: 13.48, tab: "Smart Water Monitoring", title: "Smart Water Monitoring & Display", note: "Live TDS, litres and bottles saved", href: PRODUCTS.swms.href },
  { start: 13.48, end: 18.68, tab: "Contactless", title: "Contactless Water Dispensing", note: "Bottle fillers and drinking fountains, touch-free", href: PRODUCTS.contactless.href },
  { start: 18.68, end: 21.68, tab: "Facility", title: "Smart Facility Monitoring", note: "Air quality, bins and occupancy", href: PRODUCTS.facility.href },
  { start: 21.68, end: 24.93, tab: "PEL equipment", title: "PEL Waste Reduction", note: "BriteBin at Lalbagh, Bengaluru", href: PRODUCTS.pel.href },
  { start: 24.93, end: 27.47, tab: "OASIS", title: "OASIS Drinking Fountains", note: "Fountains and bottle filler combos", href: PRODUCTS.oasis.href },
];

const segmentAt = (t: number) => {
  for (let i = SEGMENTS.length - 1; i >= 0; i--) if (t >= SEGMENTS[i].start) return i;
  return 0;
};

export function ProductReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRefs = useRef<(HTMLElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.pause();
    else v.play().catch(() => {});

    let shown = -1;
    let wasPaused: boolean | null = null;
    let raf = 0;
    const tick = () => {
      if (v.paused !== wasPaused) {
        wasPaused = v.paused;
        setPaused(v.paused);
      }
      const t = v.currentTime;
      const i = segmentAt(t);
      if (i !== shown) {
        shown = i;
        setCurrent(i);
        barRefs.current.forEach((bar, j) => {
          if (bar && j !== i) bar.style.width = "0";
        });
      }
      const s = SEGMENTS[i];
      const bar = barRefs.current[i];
      if (bar) bar.style.width = `${Math.min(100, ((t - s.start) / (s.end - s.start)) * 100)}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const jumpTo = (i: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = SEGMENTS[i].start + 0.35;
    v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const seg = SEGMENTS[current];

  return (
    <div className="ml-auto w-full max-w-[470px] max-md:mx-auto">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-media shadow-card">
        <video
          ref={videoRef}
          src={video.reel}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Short reel of all six Vions product lines"
          className="size-full object-cover"
        />
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? "Play reel" : "Pause reel"}
          className="absolute top-3 right-3 grid size-[34px] cursor-pointer place-items-center rounded-full bg-[rgba(15,35,64,.72)] text-white [&_svg]:size-3.5"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
        <Link
          href={seg.href}
          className="absolute inset-x-3.5 bottom-3.5 flex items-center gap-3 rounded-[14px] bg-white/95 px-3.5 py-2.5 text-[#0F2340] shadow-[0_6px_20px_rgba(0,0,0,.18)]"
        >
          <span>
            <b className="block font-display text-[15px] leading-[1.25]">{seg.title}</b>
            <small className="block text-xs text-[#6B7787] max-sm:hidden">{seg.note}</small>
          </span>
          <span className="ml-auto text-sm font-semibold whitespace-nowrap text-[#1F4FE0]">Explore →</span>
        </Link>
      </div>

      <div role="tablist" aria-label="Jump to a product" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-6">
        {SEGMENTS.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            role="tab"
            aria-selected={i === current}
            onClick={() => jumpTo(i)}
            className={cx(
              "relative cursor-pointer overflow-hidden rounded-[10px] border bg-card px-[11px] pt-[9px] pb-[11px] text-left text-[13px] leading-[1.25] font-semibold hover:border-brand hover:text-brand sm:col-span-2",
              i === current ? "border-brand text-brand" : "border-line text-ink-2",
            )}
          >
            {s.tab}
            <i
              ref={(el) => {
                barRefs.current[i] = el;
              }}
              className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
