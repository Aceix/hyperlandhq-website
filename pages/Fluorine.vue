<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';
import FluorineBondArt from '../components/FluorineBondArt.vue';
import FluorineTile from '../components/FluorineTile.vue';
import SEO from '../components/SEO.vue';
import { SITE_URL } from '../components/seo';
import {
  FLUORINE_ANNOUNCEMENT_URL,
  FLUORINE_REQUEST_LINK,
  fluorineProjects,
} from '../data/fluorine';

const steps = [
  {
    number: '01',
    label: 'SHARE THE FRICTION',
    title: 'Tell us what needs building',
    description:
      'Send over a problem, workflow, or idea—whether it is a website, web app, mobile prototype, or quick proof of concept.',
  },
  {
    number: '02',
    label: 'FORM THE BOND',
    title: 'We pick and scope the build',
    description:
      'We review requests and select individuals or businesses where a focused prototype can make a tangible difference—built pro-bono.',
  },
  {
    number: '03',
    label: 'SHIP TO THE WILD',
    title: 'Put a live prototype to work',
    description:
      'We design, build, and deploy a working link you can share, test, or validate with real users, then log it here as a shipped bond.',
  },
];

const nextBondCode = `F-${String(fluorineProjects.length + 1).padStart(2, '0')}`;
const bondCountLabel = `${String(fluorineProjects.length).padStart(2, '0')} ${
  fluorineProjects.length === 1 ? 'BOND' : 'BONDS'
} LIVE`;

const getHostname = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Project Fluorine',
  url: `${SITE_URL}/fluorine/`,
  description:
    'Project Fluorine is HyperlandHQ’s open initiative building free software prototypes, websites, and proofs of concept for selected individuals and businesses.',
  isPartOf: {
    '@type': 'WebSite',
    name: 'HyperlandHQ',
    url: SITE_URL,
  },
};
</script>

<template>
  <div class="bg-ground">
    <SEO
      title="Project Fluorine | Pro-Bono Prototypes & PoCs by HyperlandHQ"
      description="Project Fluorine is HyperlandHQ's open initiative building free software prototypes, websites, and proofs of concept for selected individuals and businesses."
      path="/fluorine"
      :json-ld="jsonLd"
    />

    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-ground-warm pt-32 pb-20 md:pt-44 md:pb-28 px-6">
      <div class="relative isolate max-w-170 mx-auto flex flex-col items-center text-center gap-5 reveal">
        <FluorineBondArt variant="hero" />

        <div class="inline-flex items-center gap-3 mb-1">
          <FluorineTile size="sm" :show-details="false" />
          <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary dark:text-green-500">
            Project Fluorine &middot; Atomic No. 9
          </span>
        </div>

        <h1 class="text-[34px] md:text-[52px] font-medium leading-[1.1] tracking-[-0.03em] text-ink text-balance">
          Free software prototypes for people with real problems to solve.
        </h1>

        <p class="text-[15px] md:text-base leading-[1.7] text-ink-soft max-w-135 text-balance">
          Fluorine is the most reactive element on the periodic table—it bonds readily with almost anything it meets.
          Project Fluorine is our open initiative bonding with strangers, individuals, and businesses to ship free
          websites, apps, and proofs of concept.
        </p>

        <div class="flex flex-col sm:flex-row items-center gap-3 mt-2">
          <RouterLink
            :to="FLUORINE_REQUEST_LINK"
            class="inline-flex items-center justify-center bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors text-[13px] whitespace-nowrap"
          >
            Request a Prototype
          </RouterLink>
          <a
            :href="FLUORINE_ANNOUNCEMENT_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center justify-center gap-2 text-ink px-5 py-2.5 rounded-lg font-medium hover:bg-surface transition-colors text-[13px] whitespace-nowrap"
          >
            Read on X
            <ArrowUpRight :size="15" class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <p class="text-[13px] leading-6.5 text-ink-soft mt-2">
          <span class="inline-block w-1.5 h-1.5 rounded-full bg-primary align-middle mr-2" aria-hidden="true" />
          Open to individuals and businesses &middot; Pro-bono prototypes &amp; PoCs
        </p>
      </div>
    </section>

    <!-- Why Fluorine & How It Works -->
    <section class="bg-ground-cool py-24 md:py-32 px-6 border-y border-line">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16 reveal">
          <div class="lg:col-span-4 flex flex-col items-start gap-6">
            <FluorineTile size="lg" />
            <div>
              <span class="text-[10px] font-bold text-ink-muted uppercase tracking-[0.3em] mb-3 block">
                The Name
              </span>
              <h2 class="text-3xl md:text-4xl font-bold text-ink tracking-tight">
                Why we called it Fluorine
              </h2>
            </div>
          </div>

          <div class="lg:col-span-8 space-y-6 text-ink-body text-base md:text-lg leading-[1.7] max-w-2xl">
            <p>
              With seven valence electrons, Fluorine is one electron shy of a full outer shell—so it naturally seeks a
              bond with almost any element it encounters.
            </p>
            <p class="text-ink-soft text-[15px] md:text-base">
              That is the spirit behind this project: HyperlandHQ stepping outside our usual client pipeline to bond
              with strangers, creators, founders, and small businesses—building working software solutions that can
              meaningfully improve their lives or day-to-day processes.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-12 border-t border-line">
          <div
            v-for="(step, i) in steps"
            :key="step.number"
            :class="`bg-surface border border-line rounded-lg p-8 flex flex-col reveal stagger-${i + 1}`"
          >
            <span class="text-[10px] font-bold text-ink-muted uppercase tracking-[0.2em] mb-6">
              {{ step.number }} / {{ step.label }}
            </span>
            <h3 class="text-xl font-bold text-ink tracking-tight mb-3">
              {{ step.title }}
            </h3>
            <p class="text-sm text-ink-soft leading-relaxed">
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Shipped Bonds / Projects Grid -->
    <section id="projects" class="bg-ground py-24 md:py-32 px-6 scroll-mt-20">
      <div class="max-w-7xl mx-auto">
        <div class="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 reveal">
          <div>
            <span class="text-[10px] font-bold text-primary dark:text-green-500 uppercase tracking-[0.3em] mb-4 block">
              Shipped Bonds
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-ink tracking-tight mb-4">
              Prototypes in the wild.
            </h2>
            <p class="text-[15px] md:text-base text-ink-soft leading-[1.7] max-w-xl">
              Built for people we had never worked with before—live and verifiable.
            </p>
          </div>

          <div class="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-2 rounded-lg bg-surface-muted border border-line text-[11px] font-bold uppercase tracking-[0.2em] text-ink tabular-nums">
            <span class="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
            {{ bondCountLabel }}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="(project, i) in fluorineProjects"
            :key="project.code"
            :class="`group bg-surface border border-line rounded-lg overflow-hidden flex flex-col reveal stagger-${(i % 2) + 1}`"
          >
            <!-- Preview surface -->
            <div class="aspect-[16/10] relative overflow-hidden border-b border-line bg-tint-sage">
              <img
                v-if="project.image"
                loading="lazy"
                :src="project.image"
                :alt="`${project.name} prototype preview`"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <template v-else>
                <div class="w-full h-full flex items-center justify-center p-6">
                  <FluorineBondArt variant="card" />
                </div>
                <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span class="inline-flex items-center gap-2 rounded-lg bg-surface/90 backdrop-blur-xs border border-line-strong px-3 py-1.5 text-[11px] font-medium text-ink truncate">
                    <span class="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                    {{ getHostname(project.liveUrl) }}
                  </span>
                </div>
              </template>

              <span class="absolute top-4 left-4 rounded-lg bg-surface/90 backdrop-blur-xs border border-line-strong px-2.5 py-1 text-[11px] font-bold tracking-[0.15em] text-ink tabular-nums">
                {{ project.code }}
              </span>
            </div>

            <!-- Card body -->
            <div class="p-8 flex-1 flex flex-col">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted mb-4">
                <span>{{ project.kind }}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{{ project.recipientType }}</span>
                <template v-if="project.shipped">
                  <span aria-hidden="true">&middot;</span>
                  <span class="tabular-nums">{{ project.shipped }}</span>
                </template>
              </div>

              <h3 class="text-2xl font-bold text-ink tracking-tight mb-1.5">
                {{ project.name }}
              </h3>
              <p class="text-xs font-medium text-primary dark:text-green-500 mb-4">
                For {{ project.recipient }}
              </p>
              <p class="text-sm text-ink-soft leading-relaxed mb-8">
                {{ project.summary }}
              </p>

              <div class="mt-auto pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <a
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:text-primary dark:hover:text-green-500 transition-colors"
                >
                  Visit live prototype
                  <ArrowUpRight :size="15" class="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
                <a
                  v-if="project.postUrl"
                  :href="project.postUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-[12px] font-medium text-ink-muted hover:text-ink transition-colors"
                >
                  View post
                </a>
              </div>
            </div>
          </article>

          <!-- Next Bond Request Card -->
          <div class="rounded-lg border-2 border-dashed border-line-strong hover:border-primary/60 transition-colors p-8 md:p-10 flex flex-col justify-between min-h-80 reveal stagger-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-[0.25em] text-ink-muted tabular-nums block mb-6">
                {{ nextBondCode }} &middot; Open Bond
              </span>
              <h3 class="text-2xl md:text-3xl font-bold text-ink tracking-tight mb-4">
                Your idea, next in line.
              </h3>
              <p class="text-sm text-ink-soft leading-relaxed max-w-sm">
                Need a website, app prototype, or proof of concept for yourself or your business? Send us the problem
                you want solved and we may pick it up as the next Fluorine build.
              </p>
            </div>

            <div class="pt-8 mt-8 border-t border-line">
              <RouterLink
                :to="FLUORINE_REQUEST_LINK"
                class="group inline-flex items-center gap-2 text-[13px] font-medium text-ink hover:text-primary dark:hover:text-green-500 transition-colors"
              >
                Request a prototype
                <ArrowRight :size="15" class="transition-transform duration-300 group-hover:translate-x-1" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Closing Dark CTA -->
    <section class="px-6 py-16 pb-32 bg-ground">
      <div class="max-w-7xl mx-auto">
        <div class="rounded-lg bg-black dark:border dark:border-neutral-800 text-white p-10 md:p-20 reveal">
          <div class="max-w-2xl">
            <h2 class="text-3xl md:text-5xl font-bold mb-6 leading-tight text-balance">
              Have a software problem worth prototyping?
            </h2>
            <p class="text-neutral-300 text-base md:text-lg mb-10 border-l-2 border-primary pl-6 py-2">
              Project Fluorine selects individuals and businesses for free prototypes and proofs of concept. Tell us
              what you are trying to improve.
            </p>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <RouterLink
                :to="FLUORINE_REQUEST_LINK"
                class="inline-flex items-center justify-center bg-primary text-white px-7 py-3.5 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors whitespace-nowrap"
              >
                Request a Project Fluorine Build
              </RouterLink>
              <RouterLink
                to="/works"
                class="group inline-flex items-center justify-center gap-2 text-white px-7 py-3.5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                See Our Flagship Works
                <ArrowRight :size="16" class="transition-transform duration-300 group-hover:translate-x-1" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
