import React from "react";

/**
 * The logo's `>_`, large and faint, set around the hero text so it reads as typed at a prompt.
 * Centres itself in the enclosing `relative isolate` box and sits behind its text. The `>` draws in
 * with the enclosing `reveal`, then the cursor appears and keeps blinking.
 */
export const HeroPrompt: React.FC = () => (
  <div className="pointer-events-none absolute -z-10 inset-x-0 top-1/2 h-64 md:h-88 -translate-y-1/2 text-primary" aria-hidden="true">
    <svg
      viewBox="14 16.1 18.6 32.2"
      className="absolute right-[calc(50%+72px)] md:right-[calc(50%+200px)] h-full opacity-9 dark:opacity-22"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="art-draw" pathLength={1} d="M16.3 18.4 30.3 32.2 16.3 46" />
    </svg>
    <div className="absolute bottom-0 left-[calc(50%+132px)] md:left-[calc(50%+228px)] h-1/7 aspect-[3.8] opacity-18 dark:opacity-40">
      <div className="hero-cursor h-full rounded-full bg-primary" />
    </div>
  </div>
);
