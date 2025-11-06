<script setup lang="ts">
type BadgeColor = 'gray' | 'success' | 'warning' | 'danger' | 'info';

const props = withDefaults(
  defineProps<{
    color?: BadgeColor;
  }>(),
  {
    color: 'gray' as BadgeColor
  }
);

const colors: Record<BadgeColor, string> = {
  gray: 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-900/60 dark:text-slate-200 dark:ring-slate-700',
  success: 'bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/40',
  warning: 'bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/40',
  danger: 'bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-200 dark:ring-rose-500/40',
  info: 'bg-blue-100 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-200 dark:ring-blue-500/40'
};
</script>

<template>
  <span class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset" :class="colors[props.color]">
    <slot />
  </span>
</template>
