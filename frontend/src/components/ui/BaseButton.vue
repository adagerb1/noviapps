<script setup lang="ts">
import { computed } from 'vue';
import type { RouteLocationRaw } from 'vue-router';

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    block?: boolean;
    loading?: boolean;
    to?: RouteLocationRaw;
    href?: string;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  {
    variant: 'primary',
    size: 'md',
    block: false,
    loading: false,
    to: undefined,
    href: undefined,
    type: 'button'
  }
);

const sizeClasses: Record<typeof props.size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-3 text-base'
};

const variantClasses: Record<typeof props.variant, string> = {
  primary:
    'bg-primary-600 text-white shadow-sm hover:bg-primary-700 focus-visible:outline-primary-600 disabled:bg-primary-300',
  secondary:
    'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-primary-500 disabled:bg-slate-100',
  ghost:
    'text-slate-600 hover:bg-slate-100 focus-visible:outline-primary-500 disabled:text-slate-400'
};
const elementTag = computed(() => {
  if (props.to) return 'RouterLink';
  if (props.href) return 'a';
  return 'button';
});
</script>

<template>
  <component
    :is="elementTag"
    :type="elementTag === 'button' ? props.type : undefined"
    :to="props.to"
    :href="props.href"
    class="inline-flex items-center justify-center gap-2 rounded-lg font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed"
    :class="[
      sizeClasses[props.size],
      variantClasses[props.variant],
      props.block ? 'w-full' : 'w-auto',
      props.loading ? 'opacity-80' : ''
    ]"
    :disabled="elementTag === 'button' ? props.loading : undefined"
    >
      <svg
        v-if="props.loading"
        class="h-4 w-4 animate-spin"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
      </svg>
      <slot />
    </component>
  </template>
