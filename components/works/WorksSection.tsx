import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Orbit } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { works } from "../../data/works";
import { useTheme } from "../ThemeContext";
import type { RingColors, RingEngine } from "./ringEngine";
import { detent } from "./ringMath";
import { WorkLink } from "./WorkLink";
import { WorksGrid } from "./WorksGrid";

const LAST = works.length - 1;
/** Scrolling this far past an opened project puts it away. */
const CLOSE_AFTER_PX = 40;

const canShowRing = () =>
  typeof window !== "undefined" &&
  "WebGL2RenderingContext" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Reads the theme's CSS colours as 0..1 RGB for the shaders. */
const readColors = (): RingColors => {
  const styles = getComputedStyle(document.documentElement);
  const ctx = document.createElement("canvas").getContext("2d")!;
  const rgb = (token: string): [number, number, number] => {
    ctx.fillStyle = styles.getPropertyValue(token).trim(); // normalises to #rrggbb
    const hex = parseInt(String(ctx.fillStyle).slice(1), 16);
    return [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
  };
  return { ground: rgb("--color-ground-warm"), dots: rgb("--color-ink-faint"), marker: rgb("--color-primary") };
};

const Heading: React.FC = () => (
  <>
    <span className="text-[10px] font-bold text-ink-soft uppercase tracking-[0.3em] mb-2 block short:hidden">
      Our products &amp; client work
    </span>
    <h2 className="text-3xl lg:text-[40px] short:text-xl font-bold text-ink tracking-tight leading-tight">Featured works</h2>
  </>
);

export const WorksSection: React.FC = () => {
  const [ring, setRing] = useState(canShowRing);

  if (!ring) {
    return (
      <section className="bg-ground-warm py-24 md:py-32 px-6" id="works">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16">
            <Heading />
          </div>
          <WorksGrid />
        </div>
      </section>
    );
  }
  return <WorksRing onUnavailable={() => setRing(false)} />;
};

/**
 * The pinned ring. The page's scroll position is the single source of truth for
 * which print faces the viewer: scrolling turns the ring, and everything else
 * that turns it (drag, buttons, keys) ends by moving the scroll to match.
 */
const WorksRing: React.FC<{ onUnavailable: () => void }> = ({ onUnavailable }) => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const navigateRef = useRef(navigate); // `navigate` may change identity; the engine must not reload for that
  navigateRef.current = navigate;
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const travel = useRef<HTMLDivElement>(null);
  const stable = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLButtonElement>(null);
  const engine = useRef<RingEngine | null>(null);
  const unavailable = useRef(onUnavailable);
  unavailable.current = onUnavailable;

  const [front, setFront] = useState(0);
  const [tilted, setTilted] = useState(false);
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState<number | null>(null);
  // Keeps the last project's text in place while the view closes.
  const [shown, setShown] = useState(0);
  const frontRef = useRef(0);
  const openedRef = useRef<{ scroll: number } | null>(null);

  /** Where our own smooth scroll is heading; until it lands, scrolling does not turn the ring. */
  const gliding = useRef<number | null>(null);

  /**
   * Page scroll at which the section pins, and how far it takes to reach the last
   * print. `range` never depends on the toolbars, so they cannot turn the ring.
   */
  const measure = useCallback(() => {
    const start = track.current!.getBoundingClientRect().top + window.scrollY;
    const range = Math.max(1, travel.current!.offsetHeight);
    const pinned = window.scrollY > start - 1 && window.scrollY < start + range + 1;
    return { start, range, pinned };
  }, []);

  /** Returns the scroll position it is going to. */
  const scrollToPrint = useCallback(
    (index: number) => {
      const { start, range, pinned } = measure();
      const top = Math.round(start + (range * index) / LAST);
      // While pinned the move is invisible. Otherwise the page really travels, so glide.
      if (pinned) window.scrollTo({ top, behavior: "instant" });
      else {
        gliding.current = top;
        window.scrollTo({ top, behavior: "smooth" });
      }
      return top;
    },
    [measure],
  );

  const turnTo = useCallback(
    (index: number) => {
      const next = Math.min(LAST, Math.max(0, index));
      engine.current?.setTarget(next);
      scrollToPrint(next);
    },
    [scrollToPrint],
  );

  const open = useCallback(
    (index: number) => {
      if (!engine.current || openedRef.current) return;
      const { direct, link } = works[index];
      if (direct && link.to) {
        navigateRef.current(link.to);
        return;
      }
      openedRef.current = { scroll: scrollToPrint(index) };
      setShown(index);
      setOpened(index);
      frontRef.current = index;
      setFront(index);
      engine.current.open(index);
    },
    [scrollToPrint],
  );

  const close = useCallback((restoreFocus = true) => {
    if (!openedRef.current) return;
    openedRef.current = null;
    engine.current?.close();
    setOpened(null);
    if (restoreFocus) requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (opened !== null) back.current?.focus({ preventScroll: true });
  }, [opened]);

  // Scroll turns the ring. When it pauses, the ring settles squarely on a print;
  // the page itself is never moved.
  useEffect(() => {
    let frame = 0;
    let idle = 0;
    let touching = false;
    const settle = () => {
      clearTimeout(idle);
      // A resting finger is not the end of a scroll; settling then would turn the
      // ring away and back under it.
      if (touching) return;
      idle = window.setTimeout(() => {
        if (!engine.current || openedRef.current) return;
        const { start, range } = measure();
        const raw = Math.min(1, Math.max(0, (window.scrollY - start) / range)) * LAST;
        engine.current.setTarget(Math.round(raw));
      }, 140);
    };
    const update = () => {
      frame = 0;
      if (!engine.current || !track.current) return; // the page may have just been left
      if (gliding.current !== null) {
        if (Math.abs(window.scrollY - gliding.current) > 2) return;
        gliding.current = null;
      }
      if (openedRef.current) {
        if (Math.abs(window.scrollY - openedRef.current.scroll) < CLOSE_AFTER_PX) return;
        close(false);
      }
      const { start, range } = measure();
      const raw = Math.min(1, Math.max(0, (window.scrollY - start) / range)) * LAST;
      engine.current.setTarget(detent(raw));
      settle();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const takeOver = () => {
      gliding.current = null; // the visitor's own scroll always wins
    };
    const onTouchStart = () => {
      touching = true;
      takeOver();
      clearTimeout(idle);
    };
    const onTouchEnd = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      if (measure().pinned) settle();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", takeOver, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", takeOver);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [close, measure]);

  // Load the engine and images only once the section is about half a screen away.
  useEffect(() => {
    const host = stage.current!;
    // Made here, not in JSX: a destroyed WebGL context cannot be revived on the same canvas.
    const canvas = document.createElement("canvas");
    // As tall as the screen ever gets, so sliding toolbars reveal more of it
    // instead of resizing it.
    canvas.className = "absolute top-0 left-0 w-full h-lvh touch-pan-y select-none";
    canvas.setAttribute("aria-hidden", "true");
    let cancelled = false;
    let visible = false;

    const load = async () => {
      try {
        const { createRing } = await import("./ringEngine");
        if (cancelled) return;
        host.prepend(canvas);
        engine.current = createRing(canvas, {
          works,
          getHeights: () => ({ visible: host.clientHeight, stable: stable.current!.offsetHeight }),
          getSlot: () => {
            const box = slot.current!.getBoundingClientRect();
            const origin = host.getBoundingClientRect();
            return { left: box.left - origin.left, top: box.top - origin.top, width: box.width, height: box.height };
          },
          onFront: (index) => {
            frontRef.current = index;
            setFront(index);
          },
          onSettle: scrollToPrint,
          onSelect: open,
          onDismiss: () => close(),
          onTilt: setTilted,
          onLost: () => unavailable.current(),
        });
        engine.current.setColors(readColors());
        engine.current.setVisible(visible);
        window.dispatchEvent(new Event("scroll")); // pick up where the page already is
        setReady(true);
      } catch (error) {
        console.warn("Works ring unavailable, showing the grid instead.", error);
        if (!cancelled) unavailable.current();
      }
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void load();
      },
      { rootMargin: "50% 0px" },
    );
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      engine.current?.setVisible(visible);
    });
    near.observe(track.current!);
    inView.observe(host);

    return () => {
      cancelled = true;
      near.disconnect();
      inView.disconnect();
      engine.current?.destroy();
      engine.current = null;
      canvas.remove();
    };
  }, [close, open, scrollToPrint]);

  // Layout effect: a theme transition must capture the ring in its new colours.
  useLayoutEffect(() => {
    engine.current?.setColors(readColors());
  }, [theme]);

  // Keep the same print in front when the layout changes while pinned.
  useEffect(() => {
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return; // phone toolbars change height only
      width = window.innerWidth;
      if (!measure().pinned) return;
      const top = scrollToPrint(frontRef.current);
      if (openedRef.current) openedRef.current.scroll = top;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure, scrollToPrint]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (openedRef.current || (e.target as HTMLElement).closest?.("input, textarea, select")) return;
      if (!measure().pinned) return;
      e.preventDefault();
      turnTo(frontRef.current + (e.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, measure, turnTo]);

  const isOpen = opened !== null;
  const work = works[shown];
  const pad = (n: number) => String(n).padStart(2, "0");
  const control =
    "w-11 h-11 flex items-center justify-center rounded-lg text-ink hover:bg-surface disabled:text-ink-faint disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-default";
  const chrome = `transition-opacity duration-200 ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100 delay-200"}`;
  // Project lines rise one after another as the print arrives, ending with it (OPEN_SECONDS in ringEngine.ts).
  const line = (i: number) => ({
    className: `transition-[opacity,translate] ${isOpen ? "duration-300 opacity-100 translate-y-0" : "duration-150 opacity-0 translate-y-4"}`,
    style: { transitionDelay: isOpen ? `${280 + i * 40}ms` : "0ms", transitionTimingFunction: "cubic-bezier(.22,1,.36,1)" },
  });

  return (
    <section
      ref={track}
      id="works"
      className="relative bg-ground-warm [--step:32svh] md:[--step:40svh]"
      // --step is the scrolling it takes to turn from one print to the next.
      // Tallest viewport plus the travel, so the section's own height never changes
      // with the toolbars and nothing below it shifts.
      style={{ height: `calc(100lvh + ${LAST} * var(--step))` }}
    >
      {/* Rulers: CSS lengths the script needs in px. */}
      <div ref={travel} className="absolute top-0 w-px invisible" style={{ height: `calc(${LAST} * var(--step))` }} />
      <div ref={stable} className="absolute top-0 w-px h-svh invisible" />
      <div
        ref={stage}
        className={`sticky top-0 h-dvh overflow-hidden [&>canvas]:transition-opacity [&>canvas]:duration-500 ${ready ? "" : "[&>canvas]:opacity-0"}`}
      >
        {/* The canvas is inserted here. Everything below sits on top of it. */}
        <div className={`absolute inset-x-0 top-20 md:top-24 short:top-20 pointer-events-none ${chrome}`}>
          <div className="max-w-7xl mx-auto px-6">
            <Heading />
          </div>
        </div>

        {/* Every project as text, for screen readers; the buttons below cover keyboard use. */}
        <ul className="sr-only">
          {works.map((item) => (
            <li key={item.name}>
              {item.name}, {item.sector}. {item.description}{" "}
              <WorkLink link={item.link} tabIndex={-1}>
                {item.link.label}
              </WorkLink>
            </li>
          ))}
        </ul>

        <div className={`absolute inset-x-0 bottom-4 md:bottom-6 short:bottom-2 pointer-events-none ${chrome}`} inert={isOpen}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 md:gap-4 min-w-0">
              <span className="text-[13px] text-ink-soft tabular-nums whitespace-nowrap">
                {pad(front + 1)} / {pad(works.length)}
              </span>
              <button
                ref={title}
                type="button"
                onClick={() => open(front)}
                aria-label={`${works[front].name}: ${works[front].direct ? works[front].link.label : "open project"}`}
                className="group h-11 flex items-center gap-1.5 min-w-0 text-[15px] font-medium text-ink pointer-events-auto cursor-pointer"
              >
                <span className="truncate">{works[front].name}</span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-ink-muted group-hover:text-ink transition-colors"
                  aria-hidden="true"
                />
              </button>
            </div>
            <div className="flex items-center -mr-3 pointer-events-auto">
              <button
                type="button"
                onClick={() => engine.current?.setTilted(!tilted)}
                aria-label={tilted ? "Front view" : "View from above"}
                className={`${control} md:w-auto md:px-3 md:gap-2 text-[13px] font-medium`}
              >
                <Orbit size={17} aria-hidden="true" />
                <span className="hidden md:inline">{tilted ? "Front view" : "View from above"}</span>
              </button>
              <button type="button" onClick={() => turnTo(front - 1)} disabled={front === 0} aria-label="Previous project" className={control}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => turnTo(front + 1)} disabled={front === LAST} aria-label="Next project" className={control}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Project view. The engine fits the opened print into the empty slot. */}
        <div
          className="absolute inset-0 pt-20 pb-6 md:pb-10 short:pb-4 pointer-events-none"
          inert={!isOpen}
          role="region"
          aria-label={`${work.name} project`}
        >
          <div className="h-full max-w-[min(1280px,100%)] min-[1800px]:max-w-[78vw] mx-auto px-6 flex flex-col wide:flex-row gap-6 wide:gap-[7%]">
            <div ref={slot} className="flex-1 min-h-0 wide:flex-none wide:w-[50%]" />
            <div className="wide:flex-1 wide:self-center max-w-md">
              <p {...line(0)} className={`text-[13px] text-ink-soft mb-2 md:mb-4 short:mb-1 ${line(0).className}`}>
                {work.sector} / {work.engagement}
              </p>
              <h3
                {...line(1)}
                className={`text-[34px] md:text-[52px] short:text-[30px] short:mb-2 font-medium leading-[1.1] tracking-[-0.03em] text-ink mb-3 md:mb-5 ${line(1).className}`}
              >
                {work.name}
              </h3>
              <p
                {...line(2)}
                className={`text-[15px] md:text-base leading-[1.7] short:text-sm short:leading-normal short:mb-4 text-ink-soft mb-5 md:mb-8 ${line(2).className}`}
              >
                {work.description}
              </p>
              <div {...line(3)} className={`flex flex-wrap items-center gap-2 ${isOpen ? "pointer-events-auto" : ""} ${line(3).className}`}>
                <WorkLink
                  link={work.link}
                  className="inline-flex items-center justify-center gap-2 h-11 bg-inverse text-on-inverse px-4 sm:px-5 rounded-lg font-medium hover:bg-inverse-hover transition-colors text-[13px] whitespace-nowrap"
                >
                  {work.link.label}
                  <ArrowRight size={15} className={work.link.to ? "" : "-rotate-45"} aria-hidden="true" />
                </WorkLink>
                <button
                  ref={back}
                  type="button"
                  onClick={() => close()}
                  className="inline-flex items-center justify-center gap-2 h-11 text-ink px-2 sm:px-4 rounded-lg font-medium hover:bg-surface transition-colors text-[13px] whitespace-nowrap cursor-pointer"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  All works
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
