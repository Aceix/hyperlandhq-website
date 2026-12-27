<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'hero' | 'card';
  }>(),
  {
    variant: 'hero',
  },
);

/**
 * 7 outer valence electrons arranged around Fluorine at (260, 180) with r = 104,
 * leaving the right-most angle (0 deg) open for the covalent bond.
 */
const heroValenceAngles = [45, 95, 145, 195, 245, 295, 330];
const heroValenceDots = heroValenceAngles.map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    cx: +(260 + 104 * Math.cos(rad)).toFixed(1),
    cy: +(180 + 104 * Math.sin(rad)).toFixed(1),
  };
});

/**
 * 7 outer valence electrons for the compact card schematic around (122, 90) with r = 54,
 * leaving 0 deg open to bond across to the partner node at (258, 90).
 */
const cardValenceAngles = [48, 98, 148, 198, 248, 298, 328];
const cardValenceDots = cardValenceAngles.map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    cx: +(122 + 54 * Math.cos(rad)).toFixed(1),
    cy: +(90 + 54 * Math.sin(rad)).toFixed(1),
  };
});
</script>

<template>
  <!-- Hero backdrop: faint Fluorine atom bonding across a single open valence slot. -->
  <div
    v-if="variant === 'hero'"
    class="pointer-events-none absolute -z-10 inset-0 flex items-center justify-center overflow-hidden opacity-45 dark:opacity-55"
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 820 360"
      class="w-full max-w-4xl h-auto"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <!-- Outer & inner Fluorine shells -->
      <circle cx="260" cy="180" r="104" class="stroke-ink/15" stroke-width="1.25" />
      <circle cx="260" cy="180" r="56" class="stroke-ink/15" stroke-width="1" stroke-dasharray="4 6" />
      <circle cx="260" cy="180" r="14" class="stroke-ink/25 fill-ink/5" stroke-width="1.25" />

      <!-- Inner shell (2 electrons) -->
      <circle cx="260" cy="124" r="3.5" class="fill-ink/20" />
      <circle cx="260" cy="236" r="3.5" class="fill-ink/20" />

      <!-- Outer shell (7 valence electrons, 0° left open) -->
      <circle
        v-for="dot in heroValenceDots"
        :key="`${dot.cx}-${dot.cy}`"
        :cx="dot.cx"
        :cy="dot.cy"
        r="4"
        class="fill-ink/25"
      />

      <!-- Covalent bond bridge drawing in once on reveal -->
      <path
        d="M364 180H526"
        pathLength="1"
        class="art-draw stroke-primary"
        stroke-width="2"
      />
      <!-- Shared electron pair sitting on the bond -->
      <circle cx="436" cy="180" r="4.5" class="fill-primary" />
      <circle cx="454" cy="180" r="4.5" class="fill-surface stroke-primary" stroke-width="2" />

      <!-- Partner entity node (individual / business) -->
      <circle cx="590" cy="180" r="64" class="stroke-ink/15" stroke-width="1.25" stroke-dasharray="5 6" />
      <circle cx="590" cy="180" r="10" class="stroke-ink/25" stroke-width="1.25" />
      <circle cx="526" cy="180" r="3.5" class="fill-primary/70" />
    </svg>
  </div>

  <!-- Compact card schematic: Fluorine valence ring bonding to a partner entity. -->
  <svg
    v-else
    viewBox="0 0 360 180"
    class="w-full h-full"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- Fluorine atom -->
    <circle cx="122" cy="90" r="54" class="stroke-ink/20" stroke-width="1.25" />
    <circle cx="122" cy="90" r="30" class="stroke-ink/15" stroke-width="1" stroke-dasharray="3 4" />
    <circle cx="122" cy="90" r="10" class="fill-surface stroke-ink/25" stroke-width="1.25" />
    <circle cx="122" cy="60" r="2.5" class="fill-ink/25" />
    <circle cx="122" cy="120" r="2.5" class="fill-ink/25" />
    <circle
      v-for="dot in cardValenceDots"
      :key="`${dot.cx}-${dot.cy}`"
      :cx="dot.cx"
      :cy="dot.cy"
      r="3"
      class="fill-ink/30"
    />

    <!-- Covalent bond line -->
    <path
      d="M176 90H234"
      pathLength="1"
      class="art-draw stroke-primary"
      stroke-width="2"
    />
    <circle cx="199" cy="90" r="3.5" class="fill-primary" />
    <circle cx="211" cy="90" r="3.5" class="fill-surface stroke-primary" stroke-width="1.75" />

    <!-- Partner node -->
    <rect
      x="234"
      y="62"
      width="56"
      height="56"
      rx="8"
      class="fill-surface stroke-ink/20"
      stroke-width="1.25"
    />
    <circle cx="262" cy="90" r="8" class="fill-primary/20 stroke-primary" stroke-width="1.5" />
  </svg>
</template>
