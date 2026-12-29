import type { SVGProps } from "react";

/**
 * Small hand-drawn style sketchbook mascot mark inspired by the PostHog
 * editorial system in DESIGN.md, tailored as a minimal notebook/spark icon
 * for a university business student's personal link hub.
 */
export function SketchBadgeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="3"
        y="4"
        width="26"
        height="24"
        rx="5"
        fill="#f7a501"
        stroke="#23251d"
        strokeWidth="2"
      />
      <circle cx="11.5" cy="14" r="2" fill="#23251d" />
      <circle cx="20.5" cy="14" r="2" fill="#23251d" />
      <path
        d="M11 20.5c1.5 1.8 3.2 2.5 5 2.5s3.5-.7 5-2.5"
        stroke="#23251d"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M9 4 7 1.8M23 4l2-2.2" stroke="#23251d" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
