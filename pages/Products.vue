<script setup lang="ts">
import { ExternalLink } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';
import SEO from '../components/SEO.vue';

const products = [
  {
    id: 'captionhype',
    displayName: 'CaptionHype',
    tagline: 'software development | ai captioning | mobile design',
    image: '/images/captionhype/hero.webp',
    link: '/works/caption-hype',
    isInternal: true,
  },
  {
    id: 'caselify',
    name: 'Ridgerunner',
    displayName: 'Caselify',
    tagline: 'software development | legal architecture | product design',
    image: '/images/caselify.webp',
    link: 'https://caselify.com/',
  },
  {
    id: 'vendordigit',
    displayName: 'VendorDigit',
    tagline: 'software development | inventory management | web design',
    image: '/images/vendordigit.webp',
    link: 'https://vendordigit.com/',
  },
  {
    id: 'Carefusion',
    displayName: 'Carefusion',
    tagline: 'software development | healthtech | product design',
    image: '/images/carefusion.webp',
    link: 'https://carefusion.health/',
  },
];
</script>

<template>
  <div class="bg-ground pt-32 pb-24 px-6 md:px-12">
    <SEO
      title="Our Work | Products & Client Work by HyperlandHQ"
      description="Software HyperlandHQ has designed and built: Caselify for legal tech, VendorDigit for commerce, CaptionHype for social media, and CareFusion for health tech."
      path="/works"
    />
    <div class="max-w-7xl mx-auto">
      <!-- Hero Section -->
      <div class="mb-12 md:mb-24 reveal">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-medium text-ink mb-8 tracking-tighter max-w-4xl">
          Real software, shipped and in the wild.
        </h1>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        <div v-for="(product, idx) in products" :key="product.id" class="reveal group cursor-pointer">
          <RouterLink v-if="product.isInternal" :to="product.link" class="block">
            <!-- Image Container -->
            <div class="aspect-[4/3] rounded-lg overflow-hidden bg-surface-muted mb-8 relative">
              <img
                :loading="idx < 2 ? 'eager' : 'lazy'"
                :src="product.image"
                :alt="product.displayName"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <!-- Metadata -->
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <h2 class="text-2xl md:text-3xl font-bold text-ink tracking-tight">
                  {{ product.displayName }}
                </h2>
                <ExternalLink :size="20" class="text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p class="text-sm text-ink-soft font-medium tracking-wide">
                {{ product.tagline }}
              </p>
            </div>
          </RouterLink>
          <a v-else :href="product.link" target="_blank" rel="noopener noreferrer" class="block">
            <!-- Image Container -->
            <div class="aspect-[4/3] rounded-lg overflow-hidden bg-surface-muted mb-8 relative">
              <img
                :loading="idx < 2 ? 'eager' : 'lazy'"
                :src="product.image"
                :alt="product.displayName"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <!-- Metadata -->
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <h2 class="text-2xl md:text-3xl font-bold text-ink tracking-tight">
                  {{ product.displayName }}
                </h2>
                <ExternalLink :size="20" class="text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p class="text-sm text-ink-soft font-medium tracking-wide">
                {{ product.tagline }}
              </p>
            </div>
          </a>
        </div>

        <!-- "Your Product" placeholder -->
        <div class="reveal stagger-3 group">
          <div class="aspect-[4/3] rounded-lg border-2 border-dashed border-line-strong flex flex-col items-center justify-center p-12 text-center transition-colors group-hover:border-ink">
            <h3 class="text-xl font-bold text-ink mb-4 tracking-tight">Your Work?</h3>
            <p class="text-sm text-ink-soft max-w-xs mx-auto mb-8 font-medium">
              We partner with founders to build the next category-defining product.
            </p>
            <RouterLink
              to="/contact"
              class="text-[10px] font-bold uppercase tracking-widest text-ink border-b border-ink pb-1 hover:text-ink-soft hover:border-ink-soft transition-all"
            >
              Get started
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
