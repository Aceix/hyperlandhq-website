<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { Work } from '../../data/works';

defineProps<{
  link: Omit<Work['link'], 'label'>;
}>();
</script>

<template>
  <RouterLink v-if="link.to" :to="link.to">
    <slot />
  </RouterLink>
  <a v-else :href="link.href" target="_blank" rel="noopener noreferrer">
    <slot />
  </a>
</template>
