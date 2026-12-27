<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg';
    showDetails?: boolean;
  }>(),
  {
    size: 'md',
    showDetails: true,
  },
);

const sizeClasses = computed(() => {
  if (props.size === 'sm') {
    return {
      tile: 'w-11 h-11',
      stripe: 'h-[2.5px]',
      body: 'px-1.5 pt-1 pb-1.5',
      number: 'text-[10px]',
      mass: 'text-[9px]',
      dot: 'w-1.5 h-1.5',
      symbol: 'text-lg font-semibold tracking-tight',
      name: 'text-[9px]',
    };
  }
  if (props.size === 'lg') {
    return {
      tile: 'w-44 min-h-44',
      stripe: 'h-[3px]',
      body: 'px-4 pt-3.5 pb-3.5 gap-2',
      number: 'text-base',
      mass: 'text-xs',
      dot: 'w-2 h-2',
      symbol: 'text-[56px] font-medium tracking-[-0.03em]',
      name: 'text-[13px] font-semibold tracking-[0.02em] mt-1.5',
    };
  }
  return {
    tile: 'w-32 h-32',
    stripe: 'h-[3px]',
    body: 'px-3 pt-2.5 pb-3',
    number: 'text-[13px]',
    mass: 'text-[11px]',
    dot: 'w-1.5 h-1.5',
    symbol: 'text-[42px] font-medium tracking-[-0.03em]',
    name: 'text-[11px] font-semibold tracking-[0.04em]',
  };
});
</script>

<template>
  <div
    :class="[
      sizeClasses.tile,
      'relative inline-flex flex-col overflow-hidden rounded-lg bg-surface border border-line-strong shadow-xs dark:shadow-none text-ink select-none shrink-0',
    ]"
    role="img"
    aria-label="Fluorine element tile: symbol F, atomic number 9, atomic mass 18.998"
  >
    <div :class="[sizeClasses.stripe, 'w-full bg-primary shrink-0']" aria-hidden="true" />
    <div
      v-if="size !== 'sm'"
      class="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-tint-sage/45 to-transparent"
      aria-hidden="true"
    />

    <div
      :class="[
        sizeClasses.body,
        'relative z-10 flex-1 flex flex-col justify-between',
      ]"
    >
      <div class="flex items-center justify-between gap-2 leading-none">
        <span :class="[sizeClasses.number, 'font-bold tabular-nums text-ink']">9</span>
        <span
          v-if="showDetails && size !== 'sm'"
          :class="[sizeClasses.mass, 'font-medium tabular-nums text-ink-body']"
        >
          18.998
        </span>
        <span v-else :class="[sizeClasses.dot, 'rounded-full bg-primary']" aria-hidden="true" />
      </div>

      <template v-if="size === 'lg'">
        <div class="flex flex-col items-center text-center leading-none">
          <span :class="[sizeClasses.symbol, 'text-ink leading-none']">F</span>
          <span v-if="showDetails" :class="[sizeClasses.name, 'text-ink-body leading-none']">
            Fluorine
          </span>
        </div>
        <div v-if="showDetails" class="h-0" aria-hidden="true" />
      </template>

      <template v-else-if="size === 'md'">
        <span :class="[sizeClasses.symbol, 'text-ink text-center leading-none']">F</span>
        <span
          v-if="showDetails"
          :class="[sizeClasses.name, 'text-ink-body text-center leading-none']"
        >
          Fluorine
        </span>
      </template>

      <template v-else>
        <span :class="[sizeClasses.symbol, 'text-ink self-center leading-none']">F</span>
      </template>
    </div>

    <div
      v-if="size === 'lg' && showDetails"
      class="relative z-10 bg-surface-muted/80 border-t border-line px-4 py-2 flex items-center justify-between"
    >
      <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-body leading-none">
        Halogen
      </span>
      <span class="text-[11px] font-bold tabular-nums text-ink leading-none">2 &middot; 7</span>
    </div>
  </div>
</template>
