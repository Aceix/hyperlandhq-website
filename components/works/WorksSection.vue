<script setup lang="ts">
import { onMounted, ref } from 'vue';
import WorksGrid from './WorksGrid.vue';
import WorksHeading from './WorksHeading.vue';
import WorksRing from './WorksRing.vue';

const canShowRing = () =>
  typeof window !== 'undefined' &&
  'WebGL2RenderingContext' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Start false so SSR/prerender outputs WorksGrid; switch on mount when capable.
const ring = ref(false);

onMounted(() => {
  if (canShowRing()) {
    ring.value = true;
  }
});
</script>

<template>
  <WorksRing v-if="ring" @unavailable="ring = false" />
  <section v-else id="works" class="bg-ground-warm py-24 md:py-32 px-6">
    <div class="max-w-7xl mx-auto">
      <div class="mb-12 md:mb-16">
        <WorksHeading />
      </div>
      <WorksGrid />
    </div>
  </section>
</template>
