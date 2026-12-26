<script setup lang="ts">
import { works } from '../../data/works';
import WorkLink from './WorkLink.vue';
</script>

<template>
  <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
    <li v-for="work in works" :key="work.name">
      <WorkLink :link="work.link" class="group block">
        <div class="aspect-4/3 rounded-lg overflow-hidden bg-surface-muted mb-5">
          <img
            v-if="work.image"
            loading="lazy"
            :src="work.image"
            alt=""
            class="w-full h-full object-cover"
          />
          <div
            v-else
            class="w-full h-full bg-primary text-white text-2xl font-semibold tracking-tight flex items-end p-6"
          >
            {{ work.name }}
          </div>
        </div>
        <h3 class="text-lg font-semibold tracking-tight text-ink">{{ work.name }}</h3>
        <p class="text-xs text-ink-soft mb-2">
          {{ work.sector }} / {{ work.engagement }}
        </p>
        <p class="text-[15px] leading-[1.7] text-ink-soft">{{ work.description }}</p>
      </WorkLink>
    </li>
  </ul>
</template>
