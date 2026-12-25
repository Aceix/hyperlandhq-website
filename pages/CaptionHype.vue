<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { Check, Copy, Hash, MessageSquare, Smartphone, Star, Zap } from 'lucide-vue-next';
import SEO from '../components/SEO.vue';
import { SITE_URL } from '../components/seo';

// VERSION: 2.0 - FIGMA IMPLEMENTATION
const appStoreUrl = 'https://apps.apple.com/us/app/captionhype-photo-captions/id6766516419';
const isYearly = ref(true);
const monthlyPrice = 2.99;
const yearlyPrice = 29.99;
const yearlySavingsPercent = Math.round(((monthlyPrice * 12 - yearlyPrice) / (monthlyPrice * 12)) * 100);
const freeInterval = 'forever';

const proPrice = computed(() => (isYearly.value ? '$29.99' : '$2.99'));
const proInterval = computed(() => (isYearly.value ? '/ year' : '/mo'));
const proDescription = computed(() =>
  isYearly.value ? '150 captions per month · $2.50/mo billed yearly' : '100 captions per month',
);
const proFeatures = computed(() =>
  isYearly.value
    ? ['150 captions/month', 'Caption history in The Reel', 'Streak tracking and milestones', 'Priority generation speed']
    : ['100 captions/month', 'Caption history in The Reel', 'Streak tracking and milestones', 'Priority generation speed'],
);

const sidebarLinks = [
  { icon: Smartphone, label: 'How it works', id: 'how-it-works' },
  { icon: Zap, label: 'Features', id: 'features' },
  { icon: Star, label: 'Pricing', id: 'pricing' },
];

const steps = [
  {
    icon: Smartphone,
    title: 'Drop your photo',
    desc: "From your gallery or straight from your camera. That's the only input CaptionHype needs.",
    color: 'bg-orange-50 text-orange-500',
  },
  {
    icon: MessageSquare,
    title: 'Get your caption',
    desc: 'Reads your photo and writes a caption in seconds. No typing, no guessing, no blank boxes.',
    color: 'bg-emerald-50 text-emerald-500',
  },
  {
    icon: Copy,
    title: 'Copy and post',
    desc: "Paste it wherever you're posting — Instagram, WhatsApp, TikTok. That's it.",
    color: 'bg-purple-50 text-purple-500',
  },
];

const freeFeatures = ['5 lifetime generations', 'Full AI caption generation', 'Short or long captions', 'No card. No sign up.'];
const tags = ['PHOTOS', 'CAPTIONS', 'COPY', 'SHARE', 'SAVE'];

// Precise background gradients from Figma
const heroGradient = {
  opacity: 0.4,
  background: `
    radial-gradient(141.42% 141.42% at 0% 0%, #853DC1 0%, rgba(133, 61, 193, 0.00) 50%),
    radial-gradient(141.42% 141.42% at 100% 0%, #FD42E6 0%, rgba(253, 66, 230, 0.00) 50%),
    radial-gradient(141.42% 141.42% at 100% 100%, #FFACEA 0%, rgba(255, 172, 234, 0.00) 50%),
    radial-gradient(141.42% 141.42% at 0% 100%, #772AF5 0%, rgba(119, 42, 245, 0.00) 50%)
  `,
};

const shareImage = {
  path: '/images/captionhype/og-captionhype.png',
  alt: 'CaptionHype: Your photo deserves better captions',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'CaptionHype',
  applicationCategory: 'PhotoApplication',
  operatingSystem: 'iOS',
  description:
    'CaptionHype helps creators, businesses, and brands generate engaging captions and enhance photos in seconds with AI.',
  url: `${SITE_URL}/works/caption-hype/`,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const onPreviewError = (event: Event) => {
  const img = event.currentTarget as HTMLImageElement;
  img.src = 'https://placehold.co/1200x800/ffffff/7c3aed?text=CaptionHype+Preview';
};

let observer: IntersectionObserver | null = null;
let mutationObserver: MutationObserver | null = null;

onMounted(() => {
  const observerOptions = { threshold: 0.1 };
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        entry.target.setAttribute('data-revealed', 'true');
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach((el) => observer?.observe(el));

  // Handle re-renders stripping classes
  mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
        const target = mutation.target as HTMLElement;
        if (target.getAttribute('data-revealed') === 'true' && !target.classList.contains('active')) {
          target.classList.add('active');
        }
      }
    });
  });

  revealElements.forEach((el) => mutationObserver?.observe(el, { attributes: true }));
});

onBeforeUnmount(() => {
  observer?.disconnect();
  mutationObserver?.disconnect();
});
</script>

<template>
  <div class="min-h-screen bg-white font-sans text-[#171837] selection:bg-purple-100 lg:h-dvh lg:overflow-hidden">
    <SEO
      title="CaptionHype | AI Caption Generator & Photo Enhancer"
      description="CaptionHype helps creators, businesses, and brands generate engaging captions and enhance photos in seconds with AI. Free to start, no sign up required."
      path="/works/caption-hype"
      :image="shareImage"
      type="product"
      :json-ld="jsonLd"
    />
    <!-- Sidebar - Fixed Left -->
    <aside class="fixed inset-y-0 left-0 z-50 hidden h-dvh w-[315px] flex-col overflow-hidden border-r border-purple-100/30 bg-[#853dc1]/5 p-8 lg:flex">
      <div class="mb-10 flex items-center gap-3">
        <div class="w-12 h-12 bg-white border border-purple-100 rounded-2xl flex items-center justify-center">
          <img src="/images/captionhype/logo-plain.jpg" alt="" class="w-8 h-8 object-contain" />
        </div>
        <span class="text-2xl font-black tracking-tighter text-[#853dc1] uppercase">CaptionHype</span>
      </div>

      <div class="mb-10 space-y-5">
        <h2 class="text-[27px] font-serif leading-tight text-black">Create content that gets noticed</h2>
        <p class="text-sm text-black/80 leading-relaxed">
          CaptionHype helps creators, businesses, and brands generate engaging captions, improve visuals, and create social-ready content in seconds with AI.
        </p>
      </div>

      <div class="mb-12 flex gap-4">
        <a href="#pricing" class="flex-1 py-3 px-4 rounded-full border border-[#853dc1] text-[#853dc1] text-sm font-bold hover:bg-white transition-all shadow-sm text-center">
          Pricing
        </a>
        <a
          :href="appStoreUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="flex-1 py-3 px-4 rounded-full bg-gradient-to-b from-[#853dc1] to-[#4c1d95] text-white text-sm font-bold shadow-lg shadow-purple-200 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
        >
          Try for free
        </a>
      </div>

      <nav class="min-h-0 flex-1 space-y-6">
        <p class="text-xs font-bold text-black/50 uppercase tracking-widest">Jump to:</p>
        <div class="space-y-2">
          <a
            v-for="link in sidebarLinks"
            :key="link.id"
            :href="`#${link.id}`"
            class="flex items-center gap-3 p-3 rounded-xl hover:bg-white/50 transition-colors group"
          >
            <component :is="link.icon" :size="18" class="text-black/60 group-hover:text-[#853dc1] transition-colors" />
            <span class="text-sm font-medium text-black/90 group-hover:text-[#853dc1]">{{ link.label }}</span>
          </a>
        </div>
      </nav>

      <div class="mt-8 border-t border-purple-100/50 pt-6 space-y-4">
        <p class="text-xs text-black/60 leading-relaxed italic">
          Built for everyday posters, creators, marketers, and businesses who want faster content creation without sacrificing quality.
        </p>
        <p class="text-[10px] font-bold text-black/40 uppercase tracking-widest">
          Copyright 2026. CaptionHype Inc.
        </p>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="min-w-0 bg-white lg:ml-[315px] lg:h-dvh lg:overflow-y-auto">
      <!-- Mobile Navbar -->
      <div class="lg:hidden flex items-center justify-between p-6 sticky top-0 bg-white/90 backdrop-blur-md z-50 border-b border-purple-50">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-[#853dc1] rounded-lg flex items-center justify-center">
            <img src="/images/captionhype/logo-plain.jpg" alt="" class="w-5 h-5 object-contain" />
          </div>
          <span class="font-black text-[#853dc1] uppercase tracking-tighter">CaptionHype</span>
        </div>
        <a
          :href="appStoreUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-[#853dc1] text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg shadow-purple-100"
        >
          Get App
        </a>
      </div>

      <!-- Hero Section -->
      <section class="relative isolate flex min-h-[90vh] flex-col items-center overflow-hidden bg-white px-6 pt-32 pb-0 text-center md:px-20">
        <div class="absolute inset-x-0 top-0 z-0 h-[68%] pointer-events-none" :style="heroGradient" />

        <div class="reveal relative z-10 max-w-4xl">
          <div class="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/50 backdrop-blur-xl border border-white shadow-xl shadow-purple-500/5 mb-10">
            <div class="w-2 h-2 bg-[#853dc1] rounded-full animate-pulse" />
            <span class="text-[10px] font-black uppercase tracking-[0.3em] text-[#6b1ea7]">For businesses, creators, and everyday posters</span>
          </div>

          <h1 class="text-6xl md:text-[88px] font-serif leading-[1.08] tracking-normal mb-8 text-[#171837]">
            Your photo deserves <br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#853dc1] via-[#fd42e6] to-[#7c3aed]">better captions.</span>
          </h1>

          <p class="text-lg md:text-[19px] text-[#4c4352] max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            The purpose-built design platform for every social media person. Generate captions and enhance photos in seconds.
          </p>

          <div class="flex flex-col items-center gap-5 mb-12">
            <a
              :href="appStoreUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="bg-[#853dc1] text-white px-10 py-4 rounded-full text-base font-bold hover:bg-[#722eb0] transition-all hover:-translate-y-1"
            >
              Get the app
            </a>
            <p class="text-[11px] font-bold text-black/40 tracking-[0.2em] uppercase">Free to start. No sign up required.</p>
          </div>
        </div>

        <div class="relative z-10 -mt-2 w-full max-w-4xl reveal stagger-1">
          <img
            src="/images/captionhype/hero%20below.png"
            alt="CaptionHype app preview"
            class="w-full h-auto mix-blend-multiply drop-shadow-[0_50px_100px_rgba(133,61,193,0.12)]"
            @error="onPreviewError"
          />
        </div>
      </section>

      <!-- How it Works Section -->
      <section id="how-it-works" class="py-24 px-6 md:px-20 border-t border-purple-50">
        <div class="reveal max-w-6xl mx-auto mb-16">
          <span class="text-[12px] font-black uppercase tracking-[0.3em] text-[#9333ea]">How it works</span>
          <h2 class="text-4xl md:text-[58px] font-serif text-[#171837] tracking-tighter mt-5 leading-none">Three taps. Done.</h2>
          <p class="text-lg md:text-xl text-[#6b1ea7] mt-7 font-medium">From idea to post in three simple steps.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-20 max-w-6xl mx-auto">
          <div v-for="(step, i) in steps" :key="i" :class="`reveal stagger-${i + 1}`">
            <div :class="`w-16 h-16 ${step.color} rounded-[22px] flex items-center justify-center mb-7`">
              <component :is="step.icon" :size="28" />
            </div>
            <h3 class="text-2xl font-medium mb-4 tracking-tight text-[#171837]">{{ step.title }}</h3>
            <p class="text-[#6d6d6d] leading-relaxed text-base font-medium">
              {{ step.desc }}
            </p>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="py-24 px-6 md:px-20 bg-purple-50/30">
        <div class="reveal max-w-6xl mx-auto mb-16">
          <span class="text-[12px] font-black uppercase tracking-[0.3em] text-[#9333ea]">FEATURES</span>
          <h2 class="text-4xl md:text-[58px] font-serif text-[#171837] tracking-tighter mt-5 leading-[1.05]">Built for people who post. <br />Not people who write.</h2>
          <p class="text-lg md:text-xl text-[#6b1ea7] mt-7 font-medium">Everything you need to stand out on social media.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-10 max-w-6xl mx-auto">
          <!-- Main Gradient Card -->
          <div class="md:col-span-8 bg-gradient-to-br from-[#853dc1] via-[#fd42e6] to-[#fface6] rounded-[40px] p-10 md:p-12 text-white relative overflow-hidden reveal shadow-2xl shadow-purple-200">
            <div class="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.15)_0%,transparent_60%)]" />
            <div class="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-[20px] flex items-center justify-center mb-9 border border-white/30">
              <Zap :size="28" class="fill-white" />
            </div>
            <h3 class="text-3xl font-black mb-6 tracking-tight">Photo Caption Generation</h3>
            <p class="text-white/90 text-lg max-w-md mb-10 leading-relaxed font-medium">
              CaptionHype looks at your photo and figures out what to write. No product names, no descriptions, no prompts.
            </p>
            <div class="flex flex-wrap gap-4">
              <span
                v-for="tag in tags"
                :key="tag"
                class="px-7 py-3 bg-white/15 backdrop-blur-xl rounded-2xl text-xs font-black border border-white/15 uppercase tracking-[0.2em]"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- Smart CTAs Card -->
          <div class="md:col-span-4 bg-white rounded-[40px] p-10 md:p-12 reveal stagger-1 shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-purple-50">
            <div class="w-14 h-14 bg-purple-50 rounded-[20px] flex items-center justify-center mb-9 text-[#853dc1]">
              <Hash :size="28" :stroke-width="2.5" />
            </div>
            <h3 class="text-2xl font-black mb-4 tracking-tight text-[#171837]">Smart CTAs</h3>
            <p class="text-[#4c4352] leading-relaxed text-base font-medium">
              Auto-add your WhatsApp or DM links to every post. Convert followers into community with one tap.
            </p>
          </div>

          <!-- Reel History Card -->
          <div class="md:col-span-4 bg-white rounded-[40px] p-10 md:p-12 reveal stagger-2 shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-purple-50">
            <div class="w-14 h-14 bg-purple-50 rounded-[20px] flex items-center justify-center mb-9 text-[#853dc1]">
              <Star :size="28" :stroke-width="2.5" />
            </div>
            <h3 class="text-2xl font-black mb-4 tracking-tight text-[#171837]">Your captions, saved</h3>
            <p class="text-[#4c4352] leading-relaxed text-base font-medium">
              Every caption lives in The Reel. Go back, reuse, or remix your best ones anytime.
            </p>
          </div>

          <!-- Formats Card -->
          <div class="md:col-span-8 bg-white rounded-[40px] p-10 md:p-12 reveal stagger-3 shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-purple-50 flex flex-col justify-center">
            <div class="w-14 h-14 bg-purple-50 rounded-[20px] flex items-center justify-center mb-9 text-[#853dc1]">
              <MessageSquare :size="28" :stroke-width="2.5" />
            </div>
            <h3 class="text-2xl font-black mb-4 tracking-tight text-[#171837]">Short or long</h3>
            <p class="text-[#4c4352] leading-relaxed text-lg font-medium max-w-xl">
              Need something punchy for TikTok? A full caption for Instagram? Pick your format before you generate.
            </p>
          </div>
        </div>
      </section>

      <!-- Pricing Section -->
      <section id="pricing" class="bg-white px-5 py-16 sm:px-6 md:px-20 md:py-24">
        <div class="reveal mx-auto mb-10 max-w-6xl text-center sm:mb-14 md:mb-16 md:text-left">
          <span class="text-[12px] font-black uppercase tracking-[0.3em] text-[#9333ea]">PRICING</span>
          <h2 class="mt-4 text-4xl font-serif leading-[0.95] tracking-tighter text-[#111827] sm:mt-5 md:text-[58px]">Simple pricing.</h2>
          <p class="mx-auto mt-5 max-w-sm text-base font-medium leading-relaxed text-[#6b1ea7] sm:text-lg md:mx-0 md:mt-7 md:max-w-none md:text-xl">Start free. Upgrade when you need more.</p>

          <div class="relative mt-7 inline-flex w-full max-w-[320px] items-center rounded-full border border-neutral-200 bg-neutral-100/80 p-1 sm:mt-12 sm:w-auto">
            <div
              class="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out"
              :style="{ transform: isYearly ? 'translateX(calc(100% + 2px))' : 'translateX(0)' }"
            />
            <button
              type="button"
              :aria-pressed="!isYearly"
              :class="`relative z-10 flex-1 sm:px-10 py-2.5 sm:py-3.5 rounded-full text-[13px] sm:text-[15px] font-black transition-colors duration-300 ${!isYearly ? 'text-black' : 'text-neutral-500'}`"
              @click="isYearly = false"
            >
              Monthly
            </button>
            <button
              type="button"
              :aria-pressed="isYearly"
              :class="`relative z-10 flex-1 sm:px-10 py-2.5 sm:py-3.5 rounded-full text-[13px] sm:text-[15px] font-black transition-colors duration-300 flex items-center justify-center gap-2 ${isYearly ? 'text-black' : 'text-neutral-500'}`"
              @click="isYearly = true"
            >
              Yearly
              <span :class="`px-2 py-0.5 rounded-full text-[9px] uppercase tracking-tighter font-black transition-colors ${isYearly ? 'bg-[#f3e8ff] text-[#9333ea]' : 'bg-neutral-200 text-neutral-400'}`">-{{ yearlySavingsPercent }}%</span>
            </button>
          </div>
        </div>

        <div class="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-12">
          <!-- Free Card -->
          <div class="reveal flex flex-col rounded-[28px] border border-neutral-100 bg-neutral-50/70 p-6 transition-all hover:bg-white hover:shadow-2xl hover:shadow-purple-500/5 sm:p-8 md:rounded-[44px] md:p-14">
            <span class="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 sm:mb-9 sm:text-xs">FREE</span>
            <div class="mb-5 flex items-end gap-3 sm:mb-9 sm:items-baseline sm:gap-0">
              <span class="text-[52px] font-serif leading-none tracking-tighter text-[#111827] sm:text-6xl md:text-[72px]">$0</span>
              <span class="mb-1 text-[10px] font-black uppercase tracking-[0.22em] text-neutral-400 sm:mb-0 sm:ml-5 sm:text-[13px] sm:tracking-[0.3em]">{{ freeInterval }}</span>
            </div>
            <p class="mb-7 text-[15px] font-bold leading-relaxed text-neutral-500 sm:mb-10 sm:text-lg">5 captions to get started</p>
            <ul class="mb-8 flex-grow space-y-4 sm:mb-14 sm:space-y-5">
              <li
                v-for="item in freeFeatures"
                :key="item"
                class="flex items-start text-[15px] font-bold leading-snug text-[#4b5563] sm:items-center sm:text-base"
              >
                <Check :size="19" class="mr-3 mt-0.5 shrink-0 text-[#853dc1] sm:mr-4 sm:mt-0" :stroke-width="3" />
                {{ item }}
              </li>
            </ul>
            <a
              :href="appStoreUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="block w-full rounded-[18px] border-2 border-neutral-200 bg-white py-4 text-center text-base font-black text-black transition-all hover:border-[#853dc1] hover:text-[#853dc1] sm:rounded-[24px] sm:py-5 sm:text-lg"
            >
              Download free
            </a>
          </div>

          <!-- Pro Card -->
          <div class="reveal stagger-1 group relative flex flex-col overflow-hidden rounded-[28px] bg-[#853dc1] p-6 text-white shadow-2xl shadow-purple-300/30 sm:p-8 md:rounded-[44px] md:p-14">
            <div v-if="isYearly" class="relative z-10 mb-5 w-max rounded-full border border-white/20 bg-white/20 px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] backdrop-blur-xl sm:absolute sm:right-14 sm:top-14 sm:mb-0 sm:px-6 sm:py-2 sm:text-[11px]">Recommended</div>
            <div class="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] group-hover:bg-white/20 transition-colors" />

            <span class="relative z-10 mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-white/55 sm:mb-9 sm:text-xs">PRO</span>
            <div class="relative z-10 mb-5 flex items-end gap-3 sm:mb-9 sm:items-baseline sm:gap-0">
              <span class="text-[52px] font-serif leading-none tracking-tighter sm:text-6xl md:text-[72px]">{{ proPrice }}</span>
              <span class="mb-1 text-[10px] font-black uppercase tracking-[0.22em] text-white/55 sm:mb-0 sm:ml-5 sm:text-[13px] sm:tracking-[0.3em]">{{ proInterval }}</span>
            </div>
            <p class="relative z-10 mb-7 text-[15px] font-bold leading-relaxed text-white/85 sm:mb-10 sm:text-lg">{{ proDescription }}</p>
            <ul class="relative z-10 mb-8 flex-grow space-y-4 sm:mb-14 sm:space-y-5">
              <li
                v-for="item in proFeatures"
                :key="item"
                class="flex items-start text-[15px] font-bold leading-snug text-white sm:items-center sm:text-base"
              >
                <Check :size="19" class="mr-3 mt-0.5 shrink-0 text-white/55 sm:mr-4 sm:mt-0" :stroke-width="3" />
                {{ item }}
              </li>
            </ul>
            <a
              :href="appStoreUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="relative z-10 block w-full rounded-[18px] bg-white py-4 text-center text-base font-black text-[#853dc1] shadow-2xl transition-all hover:bg-purple-50 sm:rounded-[24px] sm:py-5 sm:text-lg"
            >
              Upgrade in-app
            </a>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="relative overflow-hidden rounded-t-[48px] bg-[#700a95] px-6 pt-20 pb-12 md:px-20 md:pt-24 md:pb-14 text-white">
        <!-- Large Background Branding -->
        <div class="absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[35vw] font-semibold uppercase tracking-tighter text-white/[0.03] pointer-events-none md:-bottom-20 md:text-[22vw]">
          CaptionHype
        </div>

        <div class="relative z-10 mx-auto max-w-6xl">
          <div class="mb-16 flex flex-col items-center justify-between gap-12 md:mb-24 md:flex-row md:items-start">
            <p class="max-w-sm text-center text-xl font-medium leading-tight text-white/90 md:text-left md:text-2xl">
              One photo. <br class="hidden md:block" /> One caption. <br class="hidden md:block" /> Post every day.
            </p>
            <div class="flex flex-wrap justify-center gap-x-8 gap-y-6 text-[11px] font-medium uppercase tracking-[0.3em] md:gap-x-16 md:text-[12px] md:tracking-[0.4em]">
              <RouterLink to="/works/caption-hype/privacy" class="hover:text-purple-200 transition-colors">Privacy Policy</RouterLink>
              <RouterLink to="/works/caption-hype/terms" class="hover:text-purple-200 transition-colors">Terms</RouterLink>
              <a href="mailto:captionhype@hyperlandhq.com" class="hover:text-purple-200 transition-colors">Contact</a>
            </div>
          </div>

          <div class="flex flex-col items-center justify-center">
            <div class="mb-12 flex flex-col items-center gap-6 group transition-all md:mb-16 md:flex-row md:gap-10">
              <div class="flex h-24 w-24 items-center justify-center rounded-[24px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.2)] transition-transform group-hover:scale-105 group-hover:rotate-2 md:h-36 md:w-36 md:rounded-[36px]">
                <img src="/images/captionhype/logo-plain.jpg" alt="CaptionHype Logo" class="h-14 w-14 object-contain md:h-20 md:w-20" />
              </div>
              <h2 class="text-4xl font-semibold uppercase leading-none tracking-tighter text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.4)] md:text-[110px] md:[-webkit-text-stroke:1px_rgba(255,255,255,0.45)]">
                CaptionHype
              </h2>
            </div>
            <p class="text-center text-[10px] font-medium uppercase tracking-[0.6em] text-white/20 md:tracking-[0.8em]">
              © 2026 CaptionHype. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  </div>
</template>
