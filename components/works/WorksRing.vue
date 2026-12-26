<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Orbit } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { works } from '../../data/works';
import { useTheme } from '../theme';
import type { RingColors, RingEngine } from './ringEngine';
import { detent } from './ringMath';
import WorkLink from './WorkLink.vue';
import WorksHeading from './WorksHeading.vue';

const emit = defineEmits<{
  unavailable: [];
}>();

const LAST = works.length - 1;
/** Scrolling this far past an opened project puts it away. */
const CLOSE_AFTER_PX = 40;

/** Reads the theme's CSS colours as 0..1 RGB for the shaders. */
const readColors = (): RingColors => {
  const styles = getComputedStyle(document.documentElement);
  const ctx = document.createElement('canvas').getContext('2d')!;
  const rgb = (token: string): [number, number, number] => {
    ctx.fillStyle = styles.getPropertyValue(token).trim(); // normalises to #rrggbb
    const hex = parseInt(String(ctx.fillStyle).slice(1), 16);
    return [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
  };
  return {
    ground: rgb('--color-ground-warm'),
    dots: rgb('--color-ink-faint'),
    marker: rgb('--color-primary'),
  };
};

const { theme } = useTheme();
const router = useRouter();

const track = ref<HTMLElement | null>(null);
const stage = ref<HTMLDivElement | null>(null);
const slot = ref<HTMLDivElement | null>(null);
const travel = ref<HTMLDivElement | null>(null);
const stable = ref<HTMLDivElement | null>(null);
const back = ref<HTMLButtonElement | null>(null);
const title = ref<HTMLButtonElement | null>(null);

const front = ref(0);
const tilted = ref(false);
const ready = ref(false);
const opened = ref<number | null>(null);
// Keeps the last project's text in place while the view closes.
const shown = ref(0);

let engine: RingEngine | null = null;
let frontIndex = 0;
let openedScroll: number | null = null;
/** Where our own smooth scroll is heading; until it lands, scrolling does not turn the ring. */
let gliding: number | null = null;

/**
 * Page scroll at which the section pins, and how far it takes to reach the last
 * print. `range` never depends on the toolbars, so they cannot turn the ring.
 */
const measure = () => {
  const start = track.value!.getBoundingClientRect().top + window.scrollY;
  const range = Math.max(1, travel.value!.offsetHeight);
  const pinned = window.scrollY > start - 1 && window.scrollY < start + range + 1;
  return { start, range, pinned };
};

/** Returns the scroll position it is going to. */
const scrollToPrint = (index: number) => {
  const { start, range, pinned } = measure();
  const top = Math.round(start + (range * index) / LAST);
  // While pinned the move is invisible. Otherwise the page really travels, so glide.
  if (pinned) {
    window.scrollTo({ top, behavior: 'instant' });
  } else {
    gliding = top;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  return top;
};

const turnTo = (index: number) => {
  const next = Math.min(LAST, Math.max(0, index));
  engine?.setTarget(next);
  scrollToPrint(next);
};

const open = (index: number) => {
  if (!engine || openedScroll !== null) return;
  const { direct, link } = works[index];
  if (direct && link.to) {
    void router.push(link.to);
    return;
  }
  openedScroll = scrollToPrint(index);
  shown.value = index;
  opened.value = index;
  frontIndex = index;
  front.value = index;
  engine.open(index);
};

const close = (restoreFocus = true) => {
  if (openedScroll === null) return;
  openedScroll = null;
  engine?.close();
  opened.value = null;
  if (restoreFocus) requestAnimationFrame(() => title.value?.focus({ preventScroll: true }));
};

watch(opened, (val) => {
  if (val !== null) {
    void nextTick(() => back.value?.focus({ preventScroll: true }));
  }
});

// Sync flush: a theme transition must capture the ring in its new colours.
watch(
  theme,
  () => {
    engine?.setColors(readColors());
  },
  { flush: 'sync' },
);

let cleanup = () => {};

onMounted(() => {
  const host = stage.value!;
  // Scroll turns the ring. When it pauses, the ring settles squarely on a print;
  // the page itself is never moved.
  let frame = 0;
  let idle = 0;
  let touching = false;

  const settle = () => {
    clearTimeout(idle);
    // A resting finger is not the end of a scroll; settling then would turn the
    // ring away and back under it.
    if (touching) return;
    idle = window.setTimeout(() => {
      if (!engine || openedScroll !== null) return;
      const { start, range } = measure();
      const raw = Math.min(1, Math.max(0, (window.scrollY - start) / range)) * LAST;
      engine.setTarget(Math.round(raw));
    }, 140);
  };

  const update = () => {
    frame = 0;
    if (!engine || !track.value) return; // the page may have just been left
    if (gliding !== null) {
      if (Math.abs(window.scrollY - gliding) > 2) return;
      gliding = null;
    }
    if (openedScroll !== null) {
      if (Math.abs(window.scrollY - openedScroll) < CLOSE_AFTER_PX) return;
      close(false);
    }
    const { start, range } = measure();
    const raw = Math.min(1, Math.max(0, (window.scrollY - start) / range)) * LAST;
    engine.setTarget(detent(raw));
    settle();
  };

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const takeOver = () => {
    gliding = null; // the visitor's own scroll always wins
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

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('wheel', takeOver, { passive: true });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });

  // Load the engine and images only once the section is about half a screen away.
  // Made here, not in template: a destroyed WebGL context cannot be revived on the same canvas.
  const canvas = document.createElement('canvas');
  // As tall as the screen ever gets, so sliding toolbars reveal more of it
  // instead of resizing it.
  canvas.className = 'absolute top-0 left-0 w-full h-lvh touch-pan-y select-none';
  canvas.setAttribute('aria-hidden', 'true');
  let cancelled = false;
  let visible = false;

  const load = async () => {
    try {
      const { createRing } = await import('./ringEngine');
      if (cancelled) return;
      host.prepend(canvas);
      engine = createRing(canvas, {
        works,
        getHeights: () => ({ visible: host.clientHeight, stable: stable.value!.offsetHeight }),
        getSlot: () => {
          const box = slot.value!.getBoundingClientRect();
          const origin = host.getBoundingClientRect();
          return {
            left: box.left - origin.left,
            top: box.top - origin.top,
            width: box.width,
            height: box.height,
          };
        },
        onFront: (index) => {
          frontIndex = index;
          front.value = index;
        },
        onSettle: scrollToPrint,
        onSelect: open,
        onDismiss: () => close(),
        onTilt: (value) => {
          tilted.value = value;
        },
        onLost: () => emit('unavailable'),
      });
      engine.setColors(readColors());
      engine.setVisible(visible);
      window.dispatchEvent(new Event('scroll')); // pick up where the page already is
      ready.value = true;
    } catch (error) {
      console.warn('Works ring unavailable, showing the grid instead.', error);
      if (!cancelled) emit('unavailable');
    }
  };

  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      void load();
    },
    { rootMargin: '50% 0px' },
  );
  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    engine?.setVisible(visible);
  });
  near.observe(track.value!);
  inView.observe(host);

  // Keep the same print in front when the layout changes while pinned.
  let width = window.innerWidth;
  const onResize = () => {
    if (window.innerWidth === width) return; // phone toolbars change height only
    width = window.innerWidth;
    if (!measure().pinned) return;
    const top = scrollToPrint(frontIndex);
    if (openedScroll !== null) openedScroll = top;
  };
  window.addEventListener('resize', onResize);

  const onKey = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'Escape') {
      close();
      return;
    }
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (openedScroll !== null || (e.target as HTMLElement).closest?.('input, textarea, select')) return;
    if (!measure().pinned) return;
    e.preventDefault();
    turnTo(frontIndex + (e.key === 'ArrowRight' ? 1 : -1));
  };
  window.addEventListener('keydown', onKey);

  cleanup = () => {
    cancelAnimationFrame(frame);
    clearTimeout(idle);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('wheel', takeOver);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('keydown', onKey);
    cancelled = true;
    near.disconnect();
    inView.disconnect();
    engine?.destroy();
    engine = null;
    canvas.remove();
  };
});

onBeforeUnmount(() => cleanup());

const isOpen = computed(() => opened.value !== null);
const work = computed(() => works[shown.value]);
const pad = (n: number) => String(n).padStart(2, '0');
const control =
  'w-11 h-11 flex items-center justify-center rounded-lg text-ink hover:bg-surface disabled:text-ink-faint disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-default';
const chrome = computed(
  () =>
    `transition-opacity duration-200 ${isOpen.value ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-200'}`,
);
// Project lines rise one after another as the print arrives, ending with it (OPEN_SECONDS in ringEngine.ts).
const lineClass = () =>
  `transition-[opacity,translate] ${isOpen.value ? 'duration-300 opacity-100 translate-y-0' : 'duration-150 opacity-0 translate-y-4'}`;
const lineStyle = (i: number) => ({
  transitionDelay: isOpen.value ? `${280 + i * 40}ms` : '0ms',
  transitionTimingFunction: 'cubic-bezier(.22,1,.36,1)',
});
</script>

<template>
  <section
    id="works"
    ref="track"
    class="relative bg-ground-warm [--step:32svh] md:[--step:40svh]"
    :style="{ height: `calc(100lvh + ${LAST} * var(--step))` }"
  >
    <!-- Rulers: CSS lengths the script needs in px. -->
    <div ref="travel" class="absolute top-0 w-px invisible" :style="{ height: `calc(${LAST} * var(--step))` }" />
    <div ref="stable" class="absolute top-0 w-px h-svh invisible" />
    <div
      ref="stage"
      :class="[
        'sticky top-0 h-dvh overflow-hidden [&>canvas]:transition-opacity [&>canvas]:duration-500',
        ready ? '' : '[&>canvas]:opacity-0',
      ]"
    >
      <!-- The canvas is inserted here. Everything below sits on top of it. -->
      <div :class="['absolute inset-x-0 top-20 md:top-24 short:top-20 pointer-events-none', chrome]">
        <div class="max-w-7xl mx-auto px-6">
          <WorksHeading />
        </div>
      </div>

      <!-- Every project as text, for screen readers; the buttons below cover keyboard use. -->
      <ul class="sr-only">
        <li v-for="item in works" :key="item.name">
          {{ item.name }}, {{ item.sector }}. {{ item.description }}{{ ' ' }}
          <WorkLink :link="item.link" tabindex="-1">{{ item.link.label }}</WorkLink>
        </li>
      </ul>

      <div
        :class="['absolute inset-x-0 bottom-4 md:bottom-6 short:bottom-2 pointer-events-none', chrome]"
        :inert="isOpen || undefined"
      >
        <div class="max-w-7xl mx-auto px-6 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 md:gap-4 min-w-0">
            <span class="text-[13px] text-ink-soft tabular-nums whitespace-nowrap">
              {{ pad(front + 1) }} / {{ pad(works.length) }}
            </span>
            <button
              ref="title"
              type="button"
              :aria-label="`${works[front].name}: ${works[front].direct ? works[front].link.label : 'open project'}`"
              class="group h-11 flex items-center gap-1.5 min-w-0 text-[15px] font-medium text-ink pointer-events-auto cursor-pointer"
              @click="open(front)"
            >
              <span class="truncate">{{ works[front].name }}</span>
              <ArrowUpRight
                :size="15"
                class="shrink-0 text-ink-muted group-hover:text-ink transition-colors"
                aria-hidden="true"
              />
            </button>
          </div>
          <div class="flex items-center -mr-3 pointer-events-auto">
            <button
              type="button"
              :aria-label="tilted ? 'Front view' : 'View from above'"
              :class="[control, 'md:w-auto md:px-3 md:gap-2 text-[13px] font-medium']"
              @click="engine?.setTilted(!tilted)"
            >
              <Orbit :size="17" aria-hidden="true" />
              <span class="hidden md:inline">{{ tilted ? 'Front view' : 'View from above' }}</span>
            </button>
            <button
              type="button"
              :disabled="front === 0"
              aria-label="Previous project"
              :class="control"
              @click="turnTo(front - 1)"
            >
              <ChevronLeft :size="20" aria-hidden="true" />
            </button>
            <button
              type="button"
              :disabled="front === LAST"
              aria-label="Next project"
              :class="control"
              @click="turnTo(front + 1)"
            >
              <ChevronRight :size="20" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <!-- Project view. The engine fits the opened print into the empty slot. -->
      <div
        class="absolute inset-0 pt-20 pb-6 md:pb-10 short:pb-4 pointer-events-none"
        :inert="!isOpen || undefined"
        role="region"
        :aria-label="`${work.name} project`"
      >
        <div class="h-full max-w-[min(1280px,100%)] min-[1800px]:max-w-[78vw] mx-auto px-6 flex flex-col wide:flex-row gap-6 wide:gap-[7%]">
          <div ref="slot" class="flex-1 min-h-0 wide:flex-none wide:w-[50%]" />
          <div class="wide:flex-1 wide:self-center max-w-md">
            <p :class="['text-[13px] text-ink-soft mb-2 md:mb-4 short:mb-1', lineClass()]" :style="lineStyle(0)">
              {{ work.sector }} / {{ work.engagement }}
            </p>
            <h3
              :class="['text-[34px] md:text-[52px] short:text-[30px] short:mb-2 font-medium leading-[1.1] tracking-[-0.03em] text-ink mb-3 md:mb-5', lineClass()]"
              :style="lineStyle(1)"
            >
              {{ work.name }}
            </h3>
            <p
              :class="['text-[15px] md:text-base leading-[1.7] short:text-sm short:leading-normal short:mb-4 text-ink-soft mb-5 md:mb-8', lineClass()]"
              :style="lineStyle(2)"
            >
              {{ work.description }}
            </p>
            <div :class="['flex flex-wrap items-center gap-2', isOpen ? 'pointer-events-auto' : '', lineClass()]" :style="lineStyle(3)">
              <WorkLink
                :link="work.link"
                class="inline-flex items-center justify-center gap-2 h-11 bg-inverse text-on-inverse px-4 sm:px-5 rounded-lg font-medium hover:bg-inverse-hover transition-colors text-[13px] whitespace-nowrap"
              >
                {{ work.link.label }}
                <ArrowRight :size="15" :class="work.link.to ? '' : '-rotate-45'" aria-hidden="true" />
              </WorkLink>
              <button
                ref="back"
                type="button"
                class="inline-flex items-center justify-center gap-2 h-11 text-ink px-2 sm:px-4 rounded-lg font-medium hover:bg-surface transition-colors text-[13px] whitespace-nowrap cursor-pointer"
                @click="close()"
              >
                <ArrowLeft :size="15" aria-hidden="true" />
                All works
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
