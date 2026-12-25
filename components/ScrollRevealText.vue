<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

export interface RevealBlock {
  text: string;
  as?: 'p' | 'h2';
  className?: string;
  /** Colour token the words settle on. */
  color?: '--color-ink' | '--color-ink-body';
}

const props = withDefaults(
  defineProps<{
    blocks: RevealBlock[];
    className?: string;
  }>(),
  { className: '' },
);

const rootEl = ref<HTMLDivElement | null>(null);
const progress = ref(0);
let frame = 0;

const update = () => {
  frame = 0;
  const el = rootEl.value;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  // Fill as the text's centre travels from the lower viewport up to just
  // above half screen height — complete once the centre passes ~45% vh.
  const center = rect.top + rect.height / 2;
  const start = vh * 0.9;
  const end = vh * 0.45;
  const next = (start - center) / Math.max(start - end, 1);

  progress.value = Math.min(1, Math.max(0, next));
};

const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(update);
};

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value = 1;
    return;
  }

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
});

onBeforeUnmount(() => {
  if (frame) cancelAnimationFrame(frame);
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  }
});

const layoutBlocks = computed(() => {
  const split = props.blocks.map((block) => block.text.split(' '));
  const totalWords = split.reduce((sum, words) => sum + words.length, 0);
  const head = progress.value * totalWords;
  let before = 0; // words in the blocks already laid out

  return props.blocks.map((block, b) => {
    const words = split[b];
    const first = before;
    before += words.length;
    const color = block.color ?? '--color-ink';

    return {
      tag: block.as ?? 'p',
      className: block.className,
      words: words.map((word, i) => {
        const t = Math.min(1, Math.max(0, head - first - i));
        return {
          word,
          color: `color-mix(in srgb, var(${color}) ${Math.round(t * 100)}%, var(--color-ink-faint))`,
        };
      }),
    };
  });
});
</script>

<template>
  <div ref="rootEl" :class="className">
    <component
      :is="block.tag"
      v-for="(block, b) in layoutBlocks"
      :key="b"
      :class="block.className"
    >
      <template v-for="(item, i) in block.words" :key="`${item.word}-${i}`">
        <span :style="{ color: item.color }">{{ item.word }}</span>
        <template v-if="i < block.words.length - 1">{{ ' ' }}</template>
      </template>
    </component>
  </div>
</template>
