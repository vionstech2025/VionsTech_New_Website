import type { ReactNode, SVGProps } from "react";

function Stroke({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/* Feature icons (24×24 line icons from the original site) */
export const icons = {
  plug: (
    <Stroke>
      <path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4" />
    </Stroke>
  ),
  chart: (
    <Stroke>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-4 3 3 5-6" />
    </Stroke>
  ),
  wrench: (
    <Stroke>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
    </Stroke>
  ),
  shield: (
    <Stroke>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </Stroke>
  ),
  tap: (
    <Stroke>
      <path d="M9 11V5a2 2 0 1 1 4 0v6" />
      <path d="M13 9.5a2 2 0 1 1 4 0V12" />
      <path d="M17 11a2 2 0 1 1 4 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L4.6 15a2 2 0 0 1 3-2.6L9 14" />
    </Stroke>
  ),
  lock: (
    <Stroke>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </Stroke>
  ),
  timer: (
    <Stroke>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5M9 2h6" />
    </Stroke>
  ),
  drop: (
    <Stroke>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
    </Stroke>
  ),
  filter: (
    <Stroke>
      <path d="M3 4h18l-7 8v6l-4 2v-8z" />
    </Stroke>
  ),
  bottle: (
    <Stroke>
      <path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3z" />
      <path d="M8 12h8" />
    </Stroke>
  ),
  waves: (
    <Stroke>
      <path d="M3 8c3 0 3-2 6-2s3 2 6 2 3-2 6-2M3 13c3 0 3-2 6-2s3 2 6 2 3-2 6-2M3 18c3 0 3-2 6-2s3 2 6 2 3-2 6-2" />
    </Stroke>
  ),
  air: (
    <Stroke>
      <path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8" />
    </Stroke>
  ),
  bin: (
    <Stroke>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </Stroke>
  ),
  people: (
    <Stroke>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
      <path d="M16 4a3 3 0 0 1 0 6M21 21v-2a5 5 0 0 0-3-4.6" />
    </Stroke>
  ),
  truck: (
    <Stroke>
      <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </Stroke>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

/* Media control icons */
export const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14" rx="1" />
    <rect x="14" y="5" width="4" height="14" rx="1" />
  </svg>
);

export const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 5v14l12-7z" />
  </svg>
);

export const SoundOffIcon = () => (
  <Stroke strokeWidth={2}>
    <path d="M11 5L6 9H2v6h4l5 4V5z" />
    <path d="M23 9l-6 6M17 9l6 6" />
  </Stroke>
);

export const SoundOnIcon = () => (
  <Stroke strokeWidth={2}>
    <path d="M11 5L6 9H2v6h4l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
  </Stroke>
);
