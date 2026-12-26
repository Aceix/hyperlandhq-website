<script setup lang="ts">
import { computed } from 'vue';
import { useHead } from '@unhead/vue';
import { DEFAULT_SHARE_IMAGE, SITE_URL, type ShareImage } from './seo';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  image?: ShareImage;
  type?: 'website' | 'article' | 'product';
  jsonLd?: object | object[];
  noindex?: boolean;
}

const props = withDefaults(defineProps<SEOProps>(), {
  type: 'website',
  noindex: false,
});

// Netlify serves every page at a trailing slash and redirects the bare path.
const url = computed(() => `${SITE_URL}${props.path.replace(/\/?$/, '/')}`);
const shareImage = computed(() => props.image ?? DEFAULT_SHARE_IMAGE);
const imageUrl = computed(() => `${SITE_URL}${shareImage.value.path}`);
const jsonLdList = computed(() =>
  props.jsonLd ? (Array.isArray(props.jsonLd) ? props.jsonLd : [props.jsonLd]) : [],
);

useHead({
  title: () => props.title,
  link: () => [{ rel: 'canonical', href: url.value }],
  meta: () => [
    { name: 'description', content: props.description },
    ...(props.noindex ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),

    { property: 'og:type', content: props.type },
    { property: 'og:site_name', content: 'HyperlandHQ' },
    { property: 'og:title', content: props.title },
    { property: 'og:description', content: props.description },
    { property: 'og:url', content: url.value },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: imageUrl.value },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: shareImage.value.alt },

    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: props.title },
    { name: 'twitter:description', content: props.description },
    { name: 'twitter:image', content: imageUrl.value },
    { name: 'twitter:image:alt', content: shareImage.value.alt },
  ],
  script: () =>
    jsonLdList.value.map((entry) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(entry),
    })),
});
</script>

<template>
  <!-- Head tags managed via @unhead/vue -->
</template>
