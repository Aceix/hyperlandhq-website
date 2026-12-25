<script setup lang="ts">
import type { ServiceArtName } from './serviceArt';

defineProps<{ name: ServiceArtName }>();

const TINTS: Record<ServiceArtName, string> = {
  consultancy: 'bg-tint-sage',
  product: 'bg-tint-sand',
  engineering: 'bg-tint-mist',
  cloud: 'bg-tint-clay',
};

const panel = 'fill-surface stroke-ink/15';
const bar = 'fill-ink/15';

const editorLines: [number, number, number, string][] = [
  [56, 38, 46, 'fill-primary'],
  [108, 38, 62, bar],
  [70, 54, 34, 'fill-ink/40'],
  [110, 54, 84, bar],
  [70, 70, 92, bar],
  [84, 86, 52, 'fill-primary/50'],
  [142, 86, 40, bar],
  [56, 102, 24, 'fill-ink/40'],
];
</script>

<template>
  <div :class="[TINTS[name], 'h-44 flex items-center justify-center overflow-hidden']">
    <svg viewBox="0 0 280 160" class="h-full w-full" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- Consultancy: An architecture plan with one route chosen. -->
      <template v-if="name === 'consultancy'">
        <path d="M140 56V80M60 104V80H220V104M140 80V104" class="stroke-ink/25" />
        <path d="M140 56V80H220V104" pathLength="1" class="art-draw stroke-primary" stroke-width="2.5" />
        <rect x="104" y="26" width="72" height="30" rx="6" :class="panel" />
        <rect x="118" y="38" width="44" height="6" rx="3" class="fill-ink/40" />
        <template v-for="x in [60, 140, 220]" :key="x">
          <rect :x="x - 32" y="104" width="64" height="30" rx="6" :class="x === 220 ? 'fill-primary' : panel" />
          <rect v-if="x !== 220" :x="x - 18" y="116" width="36" height="6" rx="3" :class="bar" />
        </template>
        <path d="M213 119l5 5 9-10" pathLength="1" class="art-draw stroke-white" stroke-width="2.5" />
      </template>

      <!-- Product: A wireframe becoming a product, on desktop and phone, with its brand colours. -->
      <template v-else-if="name === 'product'">
        <rect x="40" y="26" width="166" height="108" rx="8" :class="panel" />
        <circle v-for="x in [52, 61, 70]" :key="x" :cx="x" cy="38" r="2.5" class="fill-ink/25" />
        <path d="M40 49H206" class="stroke-ink/15" />
        <rect x="54" y="62" width="74" height="8" rx="4" class="art-grow-x fill-ink/40" />
        <rect x="54" y="77" width="52" height="6" rx="3" :class="`art-grow-x ${bar}`" />
        <rect x="54" y="94" width="38" height="14" rx="4" class="art-grow-x fill-primary" />
        <circle cx="142" cy="78" r="9" class="fill-primary" />
        <circle cx="154" cy="78" r="9" fill="#113021" />
        <circle cx="148" cy="89" r="9" fill="#F1EDE2" class="stroke-ink/15" />
        <g class="transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transform-none">
          <rect x="178" y="54" width="58" height="96" rx="10" :class="panel" />
          <rect x="187" y="66" width="40" height="34" rx="4" class="fill-primary/20" />
          <rect x="187" y="108" width="40" height="6" rx="3" class="fill-ink/40" />
          <rect x="187" y="120" width="26" height="6" rx="3" :class="bar" />
        </g>
      </template>

      <!-- Engineering: An editor with the logo's prompt waiting on the last line. -->
      <template v-else-if="name === 'engineering'">
        <rect x="40" y="22" width="200" height="116" rx="8" :class="panel" />
        <rect
          v-for="[x, y, width, fill] in editorLines"
          :key="`${x}-${y}`"
          :x="x"
          :y="y"
          :width="width"
          height="6"
          rx="3"
          :class="`art-grow-x ${fill}`"
        />
        <path d="M56 117l6 5-6 5" class="stroke-primary" stroke-width="2.5" />
        <path d="M69 127h12" class="art-cursor stroke-ink" stroke-width="2.5" />
      </template>

      <!-- Cloud: A shield over a service that keeps growing. -->
      <template v-else-if="name === 'cloud'">
        <path d="M80 34l34 12v26c0 24-14 40-34 50-20-10-34-26-34-50V46z" :class="panel" />
        <path d="M80 45l24 8.5v19c0 17-9.5 29-24 37-14.5-8-24-20-24-37v-19z" class="fill-primary/15" />
        <path d="M69 77l8 8 15-17" pathLength="1" class="art-draw stroke-primary" stroke-width="4" />
        <path d="M136 134H240" class="stroke-ink/25" />
        <rect
          v-for="(height, i) in [26, 40, 58, 82]"
          :key="height"
          :x="140 + i * 25"
          :y="134 - height"
          width="17"
          :height="height"
          rx="3"
          :class="`art-grow-y ${i === 3 ? 'fill-primary' : 'fill-surface stroke-ink/15'}`"
        />
        <path d="M146 94L173 80 198 62 226 36" pathLength="1" class="art-draw stroke-ink/50" stroke-width="2" />
      </template>
    </svg>
  </div>
</template>
