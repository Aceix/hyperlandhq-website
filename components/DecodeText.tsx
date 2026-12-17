import React, { useLayoutEffect, useState } from "react";

/** Stand-ins by width, so a scrambled word stays about as wide as the real one. */
const NARROW = "ijltfr/{}";
const MEDIUM = "aceknosuvxyz<>";
const WIDE = "mwMW#";
const START_MS = 250;
const LETTER_MS = 22; // each letter settles this long after the one before it
const SCRAMBLE_MS = 420; // how long a letter stays scrambled
const REDRAW_MS = 50;

const scramble = (letter: string) => {
  if (letter === "—") return letter;
  const pool = /[ijltfr.,']/.test(letter) ? NARROW : /[mwMW]/.test(letter) ? WIDE : MEDIUM;
  return pool[Math.floor(Math.random() * pool.length)];
};

/**
 * Text that decodes from random characters, left to right, once on arrival.
 *
 * The real text is always in the page and always sets the layout, so nothing
 * shifts and screen readers and search engines only ever meet the final words.
 * The scrambled letters are laid over it and removed when done.
 */
export const DecodeText: React.FC<{ text: string }> = ({ text }) => {
  /** Milliseconds since the start, or null when there is nothing to animate. */
  const [elapsed, setElapsed] = useState<number | null>(null);

  // Layout effect: the first painted frame must already be scrambled.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    setElapsed(0);
    const timer = window.setInterval(() => {
      const now = performance.now() - start;
      if (now < START_MS + text.length * LETTER_MS + SCRAMBLE_MS) {
        setElapsed(now);
      } else {
        clearInterval(timer);
        setElapsed(null);
      }
    }, REDRAW_MS);
    return () => {
      clearInterval(timer);
      setElapsed(null);
    };
  }, [text]);

  // Words stay whole; a line may break at a space or after a dash, as in plain text.
  const parts = text.split(/(\s+|(?<=—))/).filter(Boolean);
  let offset = 0;

  return parts.map((part, i) => {
    const from = offset;
    offset += part.length;
    if (!part.trim()) return " ";

    const settled =
      elapsed === null ? part.length : Math.floor((elapsed - START_MS - SCRAMBLE_MS) / LETTER_MS) - from;
    const decoding = settled < part.length;
    const done = Math.max(0, settled);

    return (
      <span key={i} className="relative inline-block">
        <span className={decoding ? "opacity-0" : undefined}>{part}</span>
        {decoding && (
          <span className="absolute inset-y-0 left-0 whitespace-nowrap" aria-hidden="true">
            {part.slice(0, done)}
            <span className="text-primary">{Array.from(part.slice(done), scramble).join("")}</span>
          </span>
        )}
      </span>
    );
  });
};
