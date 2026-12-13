"use client";

import { useEffect, useRef, useState } from "react";
import { SoundOffIcon, SoundOnIcon } from "./icons";

type Clip = { src: string; title: string; caption: string };

/**
 * "See it working": clips start silently when 45% visible and pause when they
 * leave the screen. Only one clip can have sound at a time.
 */
export function ClipGallery({ clips }: { clips: Clip[] }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [soundOn, setSoundOn] = useState<number | null>(null);

  useEffect(() => {
    const videos = refs.current.filter((v): v is HTMLVideoElement => !!v);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // A clip that stops (scrolled away) is muted so it starts silent next time
    const onPause = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (!v.muted) {
        v.muted = true;
        setSoundOn((cur) => (cur === refs.current.indexOf(v) ? null : cur));
      }
    };
    videos.forEach((v) => {
      v.muted = true;
      v.addEventListener("pause", onPause);
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const v = target as HTMLVideoElement;
          if (isIntersecting && !reduce) {
            v.preload = "auto";
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }),
      { threshold: 0.45 },
    );
    videos.forEach((v) => io.observe(v));

    return () => {
      io.disconnect();
      videos.forEach((v) => v.removeEventListener("pause", onPause));
    };
  }, []);

  const toggleSound = (i: number) => {
    const turnOn = soundOn !== i;
    refs.current.forEach((v, j) => {
      if (v && j !== i) v.muted = true;
    });
    const v = refs.current[i];
    if (!v) return;
    v.muted = !turnOn;
    setSoundOn(turnOn ? i : null);
    if (turnOn) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  return (
    <div className="grid gap-[18px] sm:grid-cols-2 md:grid-cols-3">
      {clips.map((clip, i) => {
        const on = soundOn === i;
        return (
          <figure
            key={clip.src}
            data-reveal
            className="relative overflow-hidden rounded-[18px] border border-line bg-card shadow-card"
          >
            <video
              ref={(el) => {
                refs.current[i] = el;
              }}
              src={`${clip.src}#t=0.1`}
              muted
              loop
              playsInline
              preload="metadata"
              className="aspect-[9/14] w-full bg-media object-cover"
            />
            <button
              type="button"
              onClick={() => toggleSound(i)}
              aria-pressed={on}
              aria-label={on ? "Turn sound off" : "Turn sound on"}
              className="absolute top-3 right-3 z-[2] flex cursor-pointer items-center gap-[7px] rounded-full bg-[rgba(15,35,64,.78)] py-2 pr-[13px] pl-[11px] text-[13px] font-semibold text-white backdrop-blur-[4px] hover:bg-[rgba(31,79,224,.92)] [&_svg]:size-[17px]"
            >
              {on ? <SoundOnIcon /> : <SoundOffIcon />}
              <span>{on ? "Sound on" : "Sound"}</span>
            </button>
            <figcaption className="px-4 py-3.5">
              <b className="block font-display text-[15.5px]">{clip.title}</b>
              <span className="text-[13.5px] text-muted">{clip.caption}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
