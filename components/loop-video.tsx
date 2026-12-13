"use client";

import { useEffect, useRef } from "react";

/**
 * Silent looping video. React does not always write the `muted` attribute into
 * server HTML, so we also set it on mount and start playback ourselves.
 * Respects prefers-reduced-motion by staying paused on the first frame.
 */
export function LoopVideo({ src, label, className }: { src: string; label?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}

/**
 * Hero frame for a tall 9:16 video.
 * - Phones and tablets: the frame has the video's own shape, sized so it fits in one screen.
 * - Desktop: the frame fills the hero column and fits the screen height. The whole video sits in
 *   the middle and a blurred copy of it, kept in step, fills the sides, so nothing is cropped.
 */
export function PortraitVideoStage({ src, label }: { src: string; label?: string }) {
  const fgRef = useRef<HTMLVideoElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const fg = fgRef.current;
    const bg = bgRef.current;
    if (!fg) return;
    fg.muted = true;
    if (bg) bg.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fg.pause();
      return;
    }
    fg.play().catch(() => {});

    // The blurred backdrop is only shown on desktop; keep it in step with the main video there.
    const follow = () => {
      if (!bg || getComputedStyle(bg).display === "none") return;
      if (bg.paused && !fg.paused) bg.play().catch(() => {});
      if (Math.abs(bg.currentTime - fg.currentTime) > 0.3) bg.currentTime = fg.currentTime;
    };
    const stop = () => bg?.pause();
    fg.addEventListener("play", follow);
    fg.addEventListener("timeupdate", follow);
    fg.addEventListener("pause", stop);
    return () => {
      fg.removeEventListener("play", follow);
      fg.removeEventListener("timeupdate", follow);
      fg.removeEventListener("pause", stop);
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-[9/16] w-[min(100%,380px,max(200px,calc((100svh_-_150px)*9/16)))] overflow-hidden rounded-[20px] bg-media shadow-card md:mx-0 md:aspect-auto md:h-[clamp(420px,calc(100svh_-_150px),680px)] md:w-full md:self-start">
      <video
        ref={bgRef}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 size-full scale-110 object-cover opacity-70 blur-2xl max-md:hidden"
      />
      <video
        ref={fgRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="absolute inset-0 size-full object-contain"
      />
    </div>
  );
}
