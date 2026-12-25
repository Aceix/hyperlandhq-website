<script setup lang="ts">
import { RouterLink } from 'vue-router';
import SEO from '../components/SEO.vue';
</script>

<template>
  <div class="bg-ground px-6 pt-40 pb-40 flex flex-col items-center text-center">
    <SEO
      title="Page Not Found | HyperlandHQ"
      description="The page you're looking for doesn't exist or has moved."
      path="/404"
      noindex
    />
    <span class="text-[10px] font-bold text-ink-muted uppercase tracking-[0.4em] block mb-6">
      404
    </span>
    <h1 class="text-4xl md:text-6xl font-bold text-ink tracking-tight leading-tight mb-8">
      Page not found
    </h1>
    <p class="text-ink-soft max-w-md mb-10">
      The page you're looking for doesn't exist or has moved.
    </p>
    <RouterLink
      to="/"
      class="inline-flex items-center justify-center bg-inverse text-on-inverse px-5 py-2.5 rounded-lg font-medium hover:bg-inverse-hover transition-colors text-[13px]"
    >
      Back to home
    </RouterLink>
  </div>
</template>
