<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { Menu, Moon, Sun, X } from 'lucide-vue-next';
import Logo from './Logo.vue';
import { useTheme } from './theme';

const route = useRoute();
const { theme, toggleTheme } = useTheme();

const isOpen = ref(false);
const scrolled = ref(false);

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Works', path: '/works' },
  { name: 'Fluorine', path: '/fluorine' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const isCaptionHype = computed(() => route.path.startsWith('/works/caption-hype'));
const isActive = (path: string) => route.path === path;
const currentYear = new Date().getFullYear();

const handleScroll = () => {
  scrolled.value = window.scrollY > 20;
};

onMounted(() => {
  handleScroll(); // the page may already be scrolled
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
  document.body.style.overflow = 'unset';
});

watch(isOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : 'unset';
  }
});

watch(
  () => route.path,
  () => {
    isOpen.value = false;
  },
);
</script>

<template>
  <!-- `overflow-x-clip`, not `hidden`: hidden creates a scroll container, which
       breaks the pinned Works section. CaptionHype has its own light identity
       and does not follow the theme. -->
  <div
    :class="[
      'min-h-screen flex flex-col overflow-x-clip',
      isCaptionHype ? 'bg-white text-neutral-900 scheme-light' : 'bg-ground',
    ]"
  >
    <template v-if="!isCaptionHype">
      <nav
        :class="[
          'fixed top-0 left-0 right-0 z-[100] border-b transition-[height,background-color,border-color,backdrop-filter] duration-300',
          scrolled
            ? 'bg-ground/80 backdrop-blur-md border-line h-16'
            : 'bg-ground/0 backdrop-blur-none border-transparent h-20',
        ]"
      >
        <div class="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <RouterLink to="/" class="flex relative z-50" aria-label="HyperlandHQ home">
            <Logo class="text-logo" />
          </RouterLink>

          <!-- Desktop Nav -->
          <div class="hidden md:flex items-center space-x-7 lg:space-x-10 absolute left-1/2 -translate-x-1/2">
            <RouterLink
              v-for="item in navItems"
              :key="item.name"
              :to="item.path"
              class="text-sm font-medium text-ink-body hover:text-ink transition-colors"
            >
              {{ item.name }}
            </RouterLink>
          </div>

          <div class="flex items-center space-x-1 relative z-50">
            <button
              type="button"
              class="w-11 h-11 -mr-3 max-md:mr-0 flex items-center justify-center text-ink-body hover:text-ink transition-colors cursor-pointer"
              :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
              @click="(e) => toggleTheme(e.currentTarget as HTMLElement)"
            >
              <Sun v-if="theme === 'dark'" :size="18" />
              <Moon v-else :size="18" />
            </button>

            <!-- Mobile Nav Toggle -->
            <button
              type="button"
              class="md:hidden p-2 text-ink relative z-50"
              :aria-expanded="isOpen"
              :aria-label="isOpen ? 'Close menu' : 'Open menu'"
              @click="isOpen = !isOpen"
            >
              <X v-if="isOpen" :size="24" />
              <Menu v-else :size="24" />
            </button>
          </div>
        </div>
      </nav>

      <!-- Mobile Nav Menu — sibling of <nav> (not a child) so the nav's
           backdrop-blur can't become its containing block and trap it inside
           the navbar box. z-[90] keeps it above all page content while the
           nav bar (z-[100]) with the toggle stays clickable on top. -->
      <div
        :class="[
          'md:hidden fixed inset-0 bg-ground z-[90] transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        ]"
      >
        <div class="px-6 pt-32 flex flex-col space-y-8 h-full overflow-y-auto pb-12">
          <RouterLink
            v-for="item in navItems"
            :key="item.name"
            :to="item.path"
            :class="[
              'text-4xl font-bold transition-colors',
              isActive(item.path)
                ? 'text-green-600 dark:text-green-500'
                : 'text-ink hover:text-green-600 dark:hover:text-green-500',
            ]"
            @click="isOpen = false"
          >
            {{ item.name }}
          </RouterLink>
        </div>
      </div>
    </template>

    <main class="flex-grow">
      <slot />
    </main>

    <footer
      v-if="!isCaptionHype"
      class="bg-black dark:border-t dark:border-neutral-800 pt-16 pb-8 md:pt-24 md:pb-12 text-white"
    >
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-start mb-12 md:mb-20 space-y-8 md:space-y-0">
          <div>
            <RouterLink to="/" class="inline-flex mb-4" aria-label="HyperlandHQ home">
              <Logo class="text-white" />
            </RouterLink>
            <p class="text-neutral-300 text-sm max-w-xs leading-relaxed">
              HyperlandHQ is a product-focused software studio and consultancy helping companies design, build, and scale dependable digital products.
            </p>
          </div>
          <div class="flex flex-wrap gap-x-12 gap-y-6">
            <div class="flex flex-col space-y-3">
              <span class="text-xs font-bold text-neutral-400 uppercase tracking-widest">Company</span>
              <RouterLink to="/" class="text-sm text-neutral-200 hover:text-white transition-colors">Home</RouterLink>
              <RouterLink to="/works" class="text-sm text-neutral-200 hover:text-white transition-colors">Works</RouterLink>
              <RouterLink to="/fluorine" class="text-sm text-neutral-200 hover:text-white transition-colors">Project Fluorine</RouterLink>
              <RouterLink to="/about" class="text-sm text-neutral-200 hover:text-white transition-colors">About</RouterLink>
              <RouterLink to="/contact" class="text-sm text-neutral-200 hover:text-white transition-colors">Contact</RouterLink>
            </div>
            <div class="flex flex-col space-y-3">
              <span class="text-xs font-bold text-neutral-400 uppercase tracking-widest">Social</span>
              <a href="https://twitter.com/hyperlandhq" target="_blank" rel="noopener noreferrer" class="text-sm text-neutral-200 hover:text-white transition-colors">Twitter</a>
              <a href="https://github.com/hyperlandhq" target="_blank" rel="noopener noreferrer" class="text-sm text-neutral-200 hover:text-white transition-colors">GitHub</a>
              <a href="https://linkedin.com/company/hyperlandhq" target="_blank" rel="noopener noreferrer" class="text-sm text-neutral-200 hover:text-white transition-colors">LinkedIn</a>
            </div>
            <div class="flex flex-col space-y-3">
              <span class="text-xs font-bold text-neutral-400 uppercase tracking-widest">Legal</span>
              <RouterLink to="/privacy" class="text-sm text-neutral-200 hover:text-white transition-colors">Privacy Policy</RouterLink>
              <RouterLink to="/terms" class="text-sm text-neutral-200 hover:text-white transition-colors">Terms and Conditions</RouterLink>
            </div>
          </div>
        </div>
        <div class="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-neutral-800 text-neutral-400 text-[10px] uppercase tracking-widest font-bold">
          <p>&copy; {{ currentYear }} HyperlandHQ. All rights reserved.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <RouterLink to="/privacy" class="hover:text-white transition-colors">Privacy Policy</RouterLink>
            <RouterLink to="/terms" class="hover:text-white transition-colors">Terms and Conditions</RouterLink>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
