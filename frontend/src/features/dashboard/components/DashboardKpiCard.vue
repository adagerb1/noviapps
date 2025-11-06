<script setup lang="ts">
const props = defineProps<{
  label: string;
  value: string | number;
  trend?: string;
  tone?: 'default' | 'success' | 'warning' | 'danger';
}>();

const tones: Record<NonNullable<typeof props.tone>, string> = {
  default: 'text-slate-900 dark:text-slate-50',
  success: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-500 dark:text-amber-300',
  danger: 'text-rose-500 dark:text-rose-400'
};
</script>

<template>
  <article class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
    <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">{{ label }}</p>
    <p class="mt-2 text-2xl font-semibold" :class="tones[tone ?? 'default']">{{ value }}</p>
    <p v-if="trend" class="mt-2 text-xs text-slate-500">{{ trend }}</p>
  </article>
</template>
