<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const props = defineProps<{ text: string }>();

/** Stand-ins by width, so a scrambled word stays about as wide as the real one. */
const NARROW = 'ijltfr/{}';
const MEDIUM = 'aceknosuvxyz<>';
const WIDE = 'mwMW#';
const START_MS = 250;
const LETTER_MS = 22; // each letter settles this long after the one before it
const SCRAMBLE_MS = 420; // how long a letter stays scrambled
const REDRAW_MS = 50;

const scramble = (letter: string) => {
  if (letter === '—') return letter;
  const pool = /[ijltfr.,']/.test(letter) ? NARROW : /[mwMW]/.test(letter) ? WIDE : MEDIUM;
  return pool[Math.floor(Math.random() * pool.length)];
};

/** Milliseconds since the start, or null when there is nothing to animate. */
const elapsed = ref<number | null>(null);
let timer: number | null = null;

const stopTimer = () => {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  elapsed.value = null;
};

const startDecode = () => {
  stopTimer();
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const start = performance.now();
  elapsed.value = 0;
  timer = window.setInterval(() => {
    const now = performance.now() - start;
    if (now < START_MS + props.text.length * LETTER_MS + SCRAMBLE_MS) {
      elapsed.value = now;
    } else {
      stopTimer();
    }
  }, REDRAW_MS);
};

onMounted(startDecode);
watch(() => props.text, startDecode);
onBeforeUnmount(stopTimer);

// Words stay whole; a line may break at a space or after a dash, as in plain text.
const renderedParts = computed(() => {
  const parts = props.text.split(/(\s+|(?<=—))/).filter(Boolean);
  let offset = 0;

  return parts.map((part) => {
    const from = offset;
    offset += part.length;
    if (!part.trim()) {
      return { isSpace: true as const, part, decoding: false, done: 0, scrambled: '' };
    }

    const settled =
      elapsed.value === null
        ? part.length
        : Math.floor((elapsed.value - START_MS - SCRAMBLE_MS) / LETTER_MS) - from;
    const decoding = settled < part.length;
    const done = Math.max(0, settled);

    return {
      isSpace: false as const,
      part,
      decoding,
      done,
      scrambled: decoding ? Array.from(part.slice(done), scramble).join('') : '',
    };
  });
});
</script>

<template>
  <template v-for="(item, i) in renderedParts" :key="i">
    <template v-if="item.isSpace">{{ ' ' }}</template>
    <span v-else class="relative inline-block">
      <span :class="item.decoding ? 'opacity-0' : undefined">{{ item.part }}</span>
      <span
        v-if="item.decoding"
        class="absolute inset-y-0 left-0 whitespace-nowrap"
        aria-hidden="true"
      >
        {{ item.part.slice(0, item.done) }}<span class="text-primary">{{ item.scrambled }}</span>
      </span>
    </span>
  </template>
</template>
