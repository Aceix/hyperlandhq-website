import React, { useEffect, useRef, useState } from "react";

interface RevealBlock {
  text: string;
  as?: "p" | "h2";
  className?: string;
  /** Colour token the words settle on. */
  color?: "--color-ink" | "--color-ink-body";
}

interface ScrollRevealTextProps {
  blocks: RevealBlock[];
  className?: string;
}

/**
 * Statement text that fills in word by word as it scrolls through the viewport,
 * running on from one block to the next. Each word is a single node whose colour
 * goes from ink-faint to its block's colour — single nodes keep copy-paste and
 * screen readers reading the sentence once.
 */
export const ScrollRevealText: React.FC<ScrollRevealTextProps> = ({ blocks, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Fill as the text's centre travels from the lower viewport up to just
      // above half screen height — complete once the centre passes ~45% vh.
      const center = rect.top + rect.height / 2;
      const start = vh * 0.9;
      const end = vh * 0.45;
      const next = (start - center) / Math.max(start - end, 1);

      setProgress(Math.min(1, Math.max(0, next)));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const split = blocks.map((block) => block.text.split(" "));
  const head = progress * split.reduce((sum, words) => sum + words.length, 0);
  let before = 0; // words in the blocks already laid out

  return (
    <div ref={ref} className={className}>
      {blocks.map(({ as: Tag = "p", className: blockClass, color = "--color-ink" }, b) => {
        const words = split[b];
        const first = before;
        before += words.length;
        return (
          <Tag key={b} className={blockClass}>
            {words.map((word, i) => {
              const t = Math.min(1, Math.max(0, head - first - i));
              return (
                <React.Fragment key={`${word}-${i}`}>
                  <span style={{ color: `color-mix(in srgb, var(${color}) ${Math.round(t * 100)}%, var(--color-ink-faint))` }}>
                    {word}
                  </span>
                  {i < words.length - 1 ? " " : null}
                </React.Fragment>
              );
            })}
          </Tag>
        );
      })}
    </div>
  );
};
