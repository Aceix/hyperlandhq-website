<script setup lang="ts">
import { ArrowRight, Minus, Plus } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';
import DecodeText from '../components/DecodeText.vue';
import FluorineBondArt from '../components/FluorineBondArt.vue';
import FluorineTile from '../components/FluorineTile.vue';
import HeroPrompt from '../components/HeroPrompt.vue';
import ScrollRevealText from '../components/ScrollRevealText.vue';
import SEO from '../components/SEO.vue';
import { SITE_URL } from '../components/seo';
import ServiceArt from '../components/ServiceArt.vue';
import type { ServiceArtName } from '../components/serviceArt';
import WorkLink from '../components/works/WorkLink.vue';
import WorksSection from '../components/works/WorksSection.vue';
import { FLUORINE_REQUEST_LINK, fluorineProjects } from '../data/fluorine';
import { bookingLink, SITE_DESCRIPTION } from '../data/site';

const latestFluorine = fluorineProjects[0];

const marquee = ['PRODUCT STUDIO', 'SOFTWARE CONSULTANCY', 'BUILT TO SCALE'];

const services: { number: string; category: string; title: string; description: string; art: ServiceArtName }[] = [
  {
    number: '01',
    category: 'PRODUCT & BRAND',
    title: 'MVP, Brand Systems & Product Design',
    description:
      'Go from rough concept to market-ready product without overbuilding. We define the core user journey, prototype quickly, and pair intuitive interfaces with a cohesive visual identity, so your product looks credible from day one.',
    art: 'product',
  },
  {
    number: '02',
    category: 'ENGINEERING',
    title: 'Custom Web & Mobile Development',
    description:
      'Full-stack software development built for speed and longevity. We write clean, maintainable code for SaaS platforms, internal tools, and customer-facing web and mobile apps.',
    art: 'engineering',
  },
  {
    number: '03',
    category: 'CLOUD & SECURITY',
    title: 'Cloud Infrastructure & Cybersecurity',
    description:
      "Rock-solid cloud setup and DevOps pipelines with security built in from the start—so your product stays reliable and your customers' data stays protected as traffic grows.",
    art: 'cloud',
  },
  {
    number: '04',
    category: 'CONSULTANCY',
    title: 'Software Consultancy & Technical Strategy',
    description:
      'Unbiased technical advisory for founders and leadership teams. We audit existing codebases, plan scalable architectures, guide build-vs.-buy decisions, and help you hire or unblock your engineering team.',
    art: 'consultancy',
  },
];

const founders = [
  {
    name: 'Kwesi',
    image: '/images/kwesi.jpeg',
    role: 'Engineering & Software Consultancy',
    bio: 'With 8+ years in software engineering and 10+ products shipped, Kwesi works directly with founders, CTOs, and business leaders to turn product goals into resilient technical roadmaps and clean production code.',
  },
  {
    name: 'Pearl',
    image: '/images/pearl-pic.jpg',
    role: 'Creative Direction & Product Design',
    bio: 'Pearl leads visual identity and product design at HyperlandHQ. Blending art direction with practical usability, she ensures every product feels human, cohesive, and unmistakable in a crowded market.',
  },
];

const faqs = [
  {
    question: 'What services does HyperlandHQ provide?',
    answer:
      'We operate as both a product studio and a software consultancy. You can partner with us for end-to-end product design and custom software development (web, mobile, and SaaS), or engage us for technical consulting—including architecture reviews, product roadmapping, and cloud infrastructure setup.',
  },
  {
    question: 'Do you work with early-stage startups or established companies?',
    answer:
      'Both. We help early-stage founders scope and launch lean MVPs quickly, and we advise established teams looking to modernize legacy software, fix performance bottlenecks, or scale new digital products.',
  },
  {
    question: 'How does your pricing work?',
    answer:
      'Completely transparently. Depending on your needs, we work on fixed-scope project milestones (ideal for MVPs and redesigns) or monthly retainers for ongoing software consultancy and product engineering—always agreed upon upfront with no hidden fees.',
  },
  {
    question: 'What happens after our product launches?',
    answer:
      "We don't disappear at handoff. Every build includes documentation, team onboarding, and post-launch support options—ranging from on-call maintenance and cloud monitoring to ongoing feature development as your user base grows.",
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'HyperlandHQ',
    url: SITE_URL,
    logo: `${SITE_URL}/images/icons/icon-512.png`,
    description: SITE_DESCRIPTION,
    email: 'support@hyperlandhq.com',
    sameAs: [
      'https://twitter.com/hyperlandhq',
      'https://github.com/hyperlandhq',
      'https://linkedin.com/company/hyperlandhq',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'HyperlandHQ',
    url: SITE_URL,
  },
];

const statementBlocks = [
  {
    as: 'h2' as const,
    className: 'mb-8 text-balance text-2xl md:text-[32px] font-medium leading-tight tracking-[-0.02em]',
    text: "Great ideas stall when the software can't keep up.",
  },
  {
    className: 'mb-5 text-[15px] md:text-base leading-[1.7]',
    color: '--color-ink-body' as const,
    text: 'Too many teams get stuck between agencies that only care about mockups and developers who ship brittle code. The result? Slow releases, costly rebuilds, and frustrated users who quietly churn.',
  },
  {
    className: 'text-[15px] md:text-base leading-[1.7]',
    color: '--color-ink-body' as const,
    text: "We've been there ourselves. We build and run our own software products, so our advice comes from what we've shipped, broken, fixed, and kept alive. Whether you need a hands-on engineering partner to build your MVP or senior software consultancy to untangle your architecture, we bring real-world product judgment to every decision.",
  },
];
</script>

<template>
  <div class="bg-ground">
    <SEO
      title="HyperlandHQ | Software Product Studio & Technical Consultancy"
      :description="SITE_DESCRIPTION"
      path="/"
      :json-ld="jsonLd"
    />
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-ground-warm pt-32 pb-20 md:pt-44 md:pb-32 px-1.5">
      <div class="relative isolate max-w-165 mx-auto px-5 flex flex-col items-center text-center gap-5 reveal">
        <HeroPrompt />
        <h1 class="text-[34px] md:text-[52px] font-medium leading-[1.1] tracking-[-0.03em] text-ink text-balance">
          <DecodeText text="We build standout software products—and help you ship yours." />
        </h1>
        <p class="text-[15px] md:text-base leading-[1.7] text-ink-soft max-w-110 text-balance">
          A product studio and software consultancy.
          <br class="hidden md:block" /> We design, build and run software people actually use.
        </p>

        <div class="flex flex-col sm:flex-row items-center gap-3 mt-2">
          <WorkLink
            :link="bookingLink"
            class="inline-flex items-center justify-center bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors text-[13px] whitespace-nowrap"
          >
            Book a Call
          </WorkLink>
          <RouterLink
            to="/works"
            class="group inline-flex items-center justify-center gap-2 text-ink px-5 py-2.5 rounded-lg font-medium hover:bg-surface transition-colors text-[13px] whitespace-nowrap"
          >
            See Our Products
            <ArrowRight :size="15" class="transition-transform duration-300 group-hover:translate-x-1" />
          </RouterLink>
        </div>

        <p class="text-[13px] leading-6.5 text-ink-soft mt-2">
          <span class="inline-block w-1.5 h-1.5 rounded-full bg-primary align-middle mr-2" />
          Trusted by 20+ teams
        </p>
      </div>
    </section>

    <!-- Marquee Section -->
    <section class="py-20 border-y border-line overflow-hidden bg-ground-cool">
      <!-- Two identical halves, each wider than the screen, so the loop has no seam. -->
      <div class="flex w-max whitespace-nowrap animate-marquee [animation-duration:90s]! motion-reduce:animate-none!">
        <div v-for="copy in 4" :key="copy" class="flex shrink-0" :aria-hidden="copy > 1">
          <span
            v-for="phrase in marquee"
            :key="phrase"
            class="text-6xl md:text-8xl font-black text-line-strong dark:text-ink-faint after:content-['•'] after:mx-6 md:after:mx-10"
          >
            {{ phrase }}
          </span>
        </div>
      </div>
    </section>

    <!-- Statement Section -->
    <section class="bg-ground-warm px-6 pt-28 pb-28 md:pt-40 md:pb-40 border-b border-line-strong dark:border-line">
      <ScrollRevealText class-name="max-w-145 mx-auto text-center" :blocks="statementBlocks" />
    </section>

    <WorksSection />

    <!-- Services Grid Section -->
    <section id="services" class="py-32 px-6 bg-ground-cool border-t border-line-strong dark:border-line">
      <div class="max-w-7xl mx-auto">
        <div class="mb-24 reveal">
          <span class="text-[10px] font-bold text-primary dark:text-green-500 uppercase tracking-[0.3em] mb-4 block">
            SERVICES &amp; CAPABILITIES
          </span>
          <h2 class="text-5xl md:text-6xl font-bold text-ink tracking-tight max-w-4xl">
            Product execution and software consultancy, under one roof.
          </h2>
          <p class="mt-6 text-base leading-[1.7] text-ink-soft max-w-xl">
            Hire us to build your product end-to-end, or bring us in as your technical advisors to guide your team.
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="(service, i) in services"
            :key="service.number"
            :class="`group bg-surface flex flex-col rounded-lg overflow-hidden reveal stagger-${(i % 4) + 1}`"
          >
            <ServiceArt :name="service.art" />
            <div class="flex-1 flex flex-col p-8">
              <h3 class="text-xl font-bold text-ink leading-snug mb-4">{{ service.title }}</h3>
              <p class="text-ink-soft text-sm leading-relaxed mb-10">{{ service.description }}</p>
              <span class="mt-auto text-[10px] font-bold text-ink-muted uppercase tracking-[0.2em]">
                {{ service.number }} / {{ service.category }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Project Fluorine Teaser Section -->
    <section class="bg-ground-warm py-24 px-6 border-t border-line">
      <div class="max-w-7xl mx-auto bg-surface border border-line rounded-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center reveal">
        <div class="lg:col-span-8 flex flex-col items-start">
          <span class="text-[10px] font-bold text-primary dark:text-green-500 uppercase tracking-[0.3em] mb-4 block">
            Project Fluorine &middot; Pro-Bono Prototypes
          </span>
          <h2 class="text-3xl md:text-4xl font-bold text-ink tracking-tight mb-4 text-balance">
            Bonding with strangers through working software.
          </h2>
          <p class="text-[15px] text-ink-soft leading-[1.7] max-w-2xl mb-8">
            Named after the most reactive element, Project Fluorine is our open initiative building free websites,
            apps, and software proofs of concept for selected individuals and businesses.
          </p>
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <RouterLink
              to="/fluorine"
              class="inline-flex items-center justify-center bg-inverse text-on-inverse px-5 py-2.5 rounded-lg text-[13px] font-medium hover:bg-inverse-hover transition-colors whitespace-nowrap"
            >
              Explore Project Fluorine
            </RouterLink>
            <RouterLink
              :to="FLUORINE_REQUEST_LINK"
              class="group inline-flex items-center justify-center gap-2 text-ink px-5 py-2.5 rounded-lg text-[13px] font-medium hover:bg-surface-muted transition-colors whitespace-nowrap"
            >
              Request a Prototype
              <ArrowRight :size="15" class="transition-transform duration-300 group-hover:translate-x-1" />
            </RouterLink>
          </div>
        </div>

        <div class="lg:col-span-4">
          <div class="bg-tint-sage border border-line rounded-lg p-6 relative overflow-hidden flex flex-col justify-between min-h-52">
            <div class="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
              <FluorineBondArt variant="card" />
            </div>
            <div class="relative z-10">
              <FluorineTile size="md" />
            </div>
            <RouterLink
              v-if="latestFluorine"
              to="/fluorine#projects"
              class="relative z-10 mt-6 inline-flex items-center justify-between gap-3 rounded-lg bg-surface/90 backdrop-blur-xs border border-line-strong px-3.5 py-2 text-xs font-medium text-ink hover:border-primary/60 transition-colors"
            >
              <span class="inline-flex items-center gap-2 truncate">
                <span class="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                <span class="tabular-nums font-bold">{{ latestFluorine.code }}</span>
                <span class="text-ink-muted">&middot;</span>
                <span class="truncate">{{ latestFluorine.name }}</span>
              </span>
              <ArrowRight :size="13" class="shrink-0 text-ink-muted" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Who We Are Section -->
    <section class="py-32 px-6 border-t border-line bg-ground-cool">
      <div class="max-w-7xl mx-auto">
        <div class="mb-20">
          <span class="text-[10px] font-bold text-ink-soft uppercase tracking-[0.3em] mb-4 block">WHO WE ARE</span>
          <h2 class="text-4xl md:text-5xl font-bold text-ink tracking-tight max-w-2xl text-balance">
            Builders first. Advisors because we've done the work.
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start border-t border-line pt-10 mb-24">
          <h3 class="lg:col-span-4 text-2xl font-bold text-ink leading-snug">Why teams work with us</h3>
          <p class="lg:col-span-8 text-xl text-ink-body leading-relaxed">
            Most consultancies have never had to keep a product alive after launch. At HyperlandHQ, we live with the
            software we build. Every architectural choice, interface detail, and roadmap trade-off is measured against
            two things:{{ ' ' }}
            <strong class="font-medium text-ink">
              does it help the user, and will it hold up as the business grows?
            </strong>
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <template v-for="founder in founders" :key="founder.name">
            <div class="relative aspect-4/5 rounded-xl overflow-hidden reveal">
              <img
                loading="lazy"
                :src="founder.image"
                :alt="`${founder.name}, HyperlandHQ co-founder`"
                class="w-full h-full object-cover"
              />
              <div class="absolute top-10 left-10 text-black text-shadow-md text-shadow-gray-400">
                <h3 class="text-2xl font-bold mb-1 tracking-tight">{{ founder.name }}</h3>
                <p class="text-black/80 font-light">Co-Founder</p>
              </div>
            </div>
            <div class="bg-surface p-8 xl:p-10 rounded-xl reveal stagger-1">
              <p class="text-[15px] font-medium text-ink leading-snug mb-4">{{ founder.role }}</p>
              <p class="text-sm text-ink-soft leading-relaxed">{{ founder.bio }}</p>
            </div>
          </template>
        </div>

        <div class="mt-10 flex md:justify-end">
          <RouterLink
            to="/about"
            class="group inline-flex items-center gap-2 py-2 text-[15px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink transition-colors"
          >
            See more about us
            <ArrowRight :size="16" class="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-32 px-6 bg-ground-cool">
      <div class="max-w-3xl mx-auto text-center mb-20">
        <h2 class="text-xl font-bold text-ink mb-4">
          Common questions before we work together
        </h2>
      </div>
      <div class="max-w-3xl mx-auto space-y-4">
        <!-- Native <details>: answers stay in the HTML for search engines. `name` keeps one open at a time. -->
        <details
          v-for="(faq, i) in faqs"
          :key="faq.question"
          name="faq"
          :class="`group bg-surface rounded-xl border border-line overflow-hidden reveal stagger-${(i % 4) + 1}`"
        >
          <summary class="px-8 py-6 flex justify-between items-center gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <h3 class="text-sm font-bold text-ink">{{ faq.question }}</h3>
            <Plus :size="16" class="shrink-0 text-ink group-open:hidden" aria-hidden="true" />
            <Minus :size="16" class="shrink-0 text-ink hidden group-open:block" aria-hidden="true" />
          </summary>
          <p class="px-8 py-6 text-sm text-ink-soft leading-relaxed border-t border-line-faint">{{ faq.answer }}</p>
        </details>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="px-6 py-20 pb-40">
      <div class="max-w-7xl mx-auto">
        <div class="relative rounded-lg overflow-hidden bg-black text-white p-12 md:p-24 min-h-[500px] flex flex-col justify-center reveal">
          <!-- Background Image / Overlay -->
          <div class="absolute inset-0 opacity-40">
            <img
              loading="lazy"
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070"
              alt="Team collaborating at HyperlandHQ"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

          <div class="relative z-10 max-w-2xl">
            <h2 class="text-4xl md:text-5xl font-bold mb-8 leading-tight text-balance">
              Ready to build software that actually holds up?
            </h2>
            <p class="text-neutral-300 text-lg mb-12 border-l-2 border-primary pl-6 py-2">
              Whether you're launching a new product from scratch or need an experienced software consultancy in your
              corner, let's talk through what you're building.
            </p>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <WorkLink
                :link="bookingLink"
                class="inline-flex items-center justify-center bg-primary text-white px-7 py-3.5 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors whitespace-nowrap"
              >
                Book a Discovery Call
              </WorkLink>
              <RouterLink
                to="/works"
                class="group inline-flex items-center justify-center gap-2 text-white px-7 py-3.5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                See Our Work
                <ArrowRight :size="16" class="transition-transform duration-300 group-hover:translate-x-1" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
