<script setup lang="ts">
import { computed, useAttrs } from 'vue';
import { RouterLink } from 'vue-router';

defineOptions({ inheritAttrs: false });

interface ButtonProps {
  to?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  type?: 'button' | 'submit';
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  type: 'button',
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const attrs = useAttrs();

const baseStyles =
  'inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50';

const variants = {
  primary: 'bg-primary hover:bg-primary-hover dark:bg-primary-hover dark:hover:bg-primary text-white',
  secondary: 'bg-surface-muted hover:bg-surface-strong text-ink',
  outline: 'border border-line-strong hover:border-ink-muted text-ink-body hover:text-ink shadow-sm',
};

const extraClass = computed(() => (typeof attrs.class === 'string' ? attrs.class : ''));

const combinedClasses = computed(
  () => `${baseStyles} ${extraClass.value.includes(variants[props.variant]) ? '' : variants[props.variant]} ${extraClass.value}`,
);

const isExternal = computed(
  () => Boolean(props.to && (props.to.startsWith('http') || props.to.startsWith('mailto:'))),
);

const forwardedAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <a
    v-if="to && isExternal"
    :href="to"
    target="_blank"
    rel="noopener noreferrer"
    :class="combinedClasses"
    v-bind="forwardedAttrs"
  >
    <slot />
  </a>
  <RouterLink
    v-else-if="to"
    :to="to"
    :class="combinedClasses"
    v-bind="forwardedAttrs"
  >
    <slot />
  </RouterLink>
  <button
    v-else
    :type="type"
    :class="combinedClasses"
    v-bind="forwardedAttrs"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>
