"use client";

import { useEffect, useRef } from "react";

/** The "AI" mark in the prompt field, with a blue glint running across it. */
export function Sparkles({ className, run }: { className?: string; run: boolean }) {
  const ref = useRef<SVGSVGElement>(null);

  // SMIL has no CSS switch, so reduced motion and off-screen stop it here
  useEffect(() => {
    if (run) ref.current?.unpauseAnimations();
    else ref.current?.pauseAnimations();
  }, [run]);

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="spark-glint" gradientUnits="userSpaceOnUse" x1="-24" y1="0" x2="0" y2="24">
          <stop offset="0" stopColor="var(--icon-on-dark)" />
          <stop offset=".35" stopColor="var(--icon-on-dark)" />
          <stop offset=".5" stopColor="var(--blue-300)" />
          <stop offset=".65" stopColor="var(--icon-on-dark)" />
          <stop offset="1" stopColor="var(--icon-on-dark)" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="-20 0"
            to="44 0"
            dur="3.6s"
            repeatCount="indefinite"
          />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#spark-glint)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 3L16.556 5.654C16.8394 7.00708 17.4685 8.26365 18.3821 9.30117C19.2958 10.3387 20.4626 11.1217 21.769 11.574L23 12L21.769 12.426C20.4626 12.8783 19.2958 13.6613 18.3821 14.6988C17.4685 15.7364 16.8394 16.9929 16.556 18.346L16 21L15.444 18.346C15.1606 16.9929 14.5315 15.7364 13.6179 14.6988C12.7042 13.6613 11.5374 12.8783 10.231 12.426L9 12L10.231 11.574C11.5374 11.1217 12.7042 10.3387 13.6179 9.30117C14.5315 8.26365 15.1606 7.00708 15.444 5.654L16 3Z" />
        <path d="M5 2L5.19 2.94C5.32616 3.61501 5.63427 4.24343 6.08451 4.76444C6.53475 5.28546 7.11187 5.68142 7.76 5.914L8 6L7.76 6.086C7.11187 6.31858 6.53475 6.71454 6.08451 7.23555C5.63427 7.75657 5.32616 8.38499 5.19 9.06L5 10L4.81 9.06C4.67384 8.38499 4.36573 7.75657 3.91549 7.23555C3.46525 6.71454 2.88813 6.31858 2.24 6.086L2 6L2.24 5.914C2.88813 5.68142 3.46525 5.28546 3.91549 4.76444C4.36573 4.24343 4.67384 3.61501 4.81 2.94L5 2Z" />
        <path d="M8 16L8.23 17.276C8.28972 17.6088 8.43287 17.9211 8.64605 18.1836C8.85923 18.4461 9.13549 18.6503 9.449 18.777L10 19L9.449 19.223C9.13543 19.3495 8.85905 19.5535 8.64569 19.8158C8.43234 20.0781 8.28897 20.3902 8.229 20.723L8 22L7.77 20.724C7.71028 20.3912 7.56713 20.0789 7.35395 19.8164C7.14077 19.5539 6.86451 19.3497 6.551 19.223L6 19L6.551 18.777C6.86457 18.6505 7.14095 18.4465 7.35431 18.1842C7.56766 17.9219 7.71103 17.6098 7.771 17.277L8 16Z" />
      </g>
    </svg>
  );
}
