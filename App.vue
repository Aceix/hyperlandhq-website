<script setup lang="ts">
import { useRoute } from 'vue-router';
import Layout from './components/Layout.vue';
import { provideTheme } from './components/theme';

provideTheme();
const route = useRoute();
</script>

<template>
  <Layout>
    <div :key="route.path" class="page-enter">
      <RouterView />
    </div>
  </Layout>
</template>
