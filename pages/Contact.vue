<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import { useRoute } from 'vue-router';
import { ChevronDown } from 'lucide-vue-next';
import Button from '../components/Button.vue';
import FluorineTile from '../components/FluorineTile.vue';
import SEO from '../components/SEO.vue';
import { FLUORINE_SERVICE_VALUE } from '../data/fluorine';

const route = useRoute();
const isFluorineQuery = (value: unknown) =>
  (Array.isArray(value) ? value[0] : value) === 'fluorine';

const formData = reactive({
  name: '',
  email: '',
  industry: '',
  companySize: '',
  budget: '',
  service: isFluorineQuery(route.query.project) ? FLUORINE_SERVICE_VALUE : '',
  details: '',
  referral: '',
});

watch(
  () => route.query.project,
  (project) => {
    if (isFluorineQuery(project)) {
      formData.service = FLUORINE_SERVICE_VALUE;
    }
  },
);

const isFluorine = computed(() => formData.service === FLUORINE_SERVICE_VALUE);

const handleSubmit = () => {
  const subjectPrefix = isFluorine.value ? 'Project Fluorine Request from' : 'Business Inquiry from';
  const subject = encodeURIComponent(`${subjectPrefix} ${formData.name}`);
  const body = encodeURIComponent(
    `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Industry: ${formData.industry}\n` +
      `Company Size: ${formData.companySize}\n` +
      `Budget: ${formData.budget}\n` +
      `Service: ${formData.service}\n` +
      `How they heard: ${formData.referral}\n\n` +
      `Project Details:\n${formData.details}`,
  );

  window.location.href = `mailto:support@hyperlandhq.com?subject=${subject}&body=${body}`;
};
</script>

<template>
  <div class="bg-ground pt-24 pb-16 md:pt-32 md:pb-24 px-6 md:px-12">
    <SEO
      title="Contact | HyperlandHQ"
      description="Talk to HyperlandHQ about software consultancy, an MVP, or a custom web or mobile build."
      path="/contact"
    />
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 lg:gap-24">
        <!-- Left Column: Info & Founder Card -->
        <div class="lg:col-span-5 reveal">
          <h1 class="text-5xl md:text-6xl lg:text-8xl font-bold text-ink mb-8 tracking-tight">
            Contact
          </h1>
          <p class="text-lg md:text-xl text-ink-body leading-relaxed mb-12 md:mb-16 max-w-lg">
            Let’s turn your ideas into something powerful—fill out the form to begin.
          </p>

          <!-- Contact Details Footer -->
          <div class="text-[10px] font-bold uppercase tracking-[0.3em] reveal stagger-1">
            <p class="text-ink-muted mb-4">Email</p>
            <a href="mailto:support@hyperlandhq.com" class="text-ink break-all">support@hyperlandhq.com</a>
          </div>
        </div>

        <!-- Right Column: Interaction Form -->
        <div class="lg:col-span-7 reveal stagger-1">
          <form id="form" class="space-y-6 scroll-mt-32 md:scroll-mt-40" @submit.prevent="handleSubmit">
            <div
              v-if="isFluorine"
              class="flex items-center gap-3.5 rounded-lg bg-ground-cool border border-line-strong px-4 py-3 text-xs text-ink-body"
            >
              <FluorineTile size="sm" :show-details="false" />
              <p class="leading-relaxed">
                <strong class="font-bold text-ink">Project Fluorine selected.</strong>
                Share the website, app, or proof of concept you have in mind in the project details below.
              </p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="relative group">
                <input
                  v-model="formData.name"
                  type="text"
                  placeholder="Your name *"
                  required
                  class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink placeholder:text-ink-muted placeholder:font-medium placeholder:text-xs"
                />
              </div>
              <div class="relative group">
                <input
                  v-model="formData.email"
                  type="email"
                  placeholder="Business email *"
                  required
                  class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink placeholder:text-ink-muted placeholder:font-medium placeholder:text-xs"
                />
              </div>
            </div>

            <!-- Dropdowns -->
            <div class="relative group">
              <select
                v-model="formData.industry"
                required
                class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
              >
                <option value="" disabled>Business industry?*</option>
                <option value="Tech">Tech</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Finance">Finance</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Other">Other</option>
              </select>
              <ChevronDown class="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" :size="14" />
            </div>

            <div class="relative group">
              <select
                v-model="formData.companySize"
                required
                class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
              >
                <option value="" disabled>Company size*</option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-200">51-200</option>
                <option value="200+">200+</option>
              </select>
              <ChevronDown class="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" :size="14" />
            </div>

            <div class="relative group">
              <select
                v-model="formData.budget"
                required
                class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
              >
                <option value="" disabled>What's your total budget for this project?*</option>
                <option value="< $1k">&lt; $1k</option>
                <option value="$1k-$5k">$1k-$5k</option>
                <option value="$5k-$10k">$5k-$10k</option>
                <option value="$10k+">$10k+</option>
              </select>
              <ChevronDown class="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" :size="14" />
            </div>

            <div class="relative group">
              <select
                v-model="formData.service"
                required
                class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
              >
                <option value="" disabled>What service are you interested in?*</option>
                <option value="Software consultancy">Software consultancy</option>
                <option :value="FLUORINE_SERVICE_VALUE">Project Fluorine (Prototype / PoC)</option>
                <option value="Full Product">Full Product</option>
                <option value="MVP Build">MVP Build</option>
                <option value="Brand Design/UI/UX">Brand Design/UI/UX</option>
                <option value="Strategy">Strategy</option>
              </select>
              <ChevronDown class="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" :size="14" />
            </div>

            <div class="relative group">
              <textarea
                v-model="formData.details"
                placeholder="Tell us more details about your project"
                class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink placeholder:text-ink-muted placeholder:font-medium placeholder:text-xs min-h-30 resize-none"
              />
            </div>

            <div class="relative group">
              <select
                v-model="formData.referral"
                required
                class="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
              >
                <option value="" disabled>How did you hear about us?*</option>
                <option value="Twitter">Twitter</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Referral">Referral</option>
                <option value="Other">Other</option>
              </select>
              <ChevronDown class="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" :size="14" />
            </div>

            <div class="pt-8">
              <Button
                type="submit"
                class="w-full bg-inverse text-on-inverse font-bold py-5 rounded-lg hover:bg-inverse-hover transition-all text-[10px] uppercase tracking-[0.2em]"
              >
                Contact us
              </Button>
              <p class="mt-4 text-[9px] text-ink-muted leading-relaxed max-w-sm">
                By clicking Contact us, you agree to the HyperlandHQ Privacy Policy and consent to the processing of your personal data.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
