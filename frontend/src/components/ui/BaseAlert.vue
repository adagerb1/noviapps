<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string;
    type?: 'info' | 'success' | 'warning' | 'error';
  }>(),
  {
    title: undefined,
    type: 'info'
  }
);

const styles: Record<typeof props.type, string> = {
  info: 'bg-blue-50 text-blue-700 ring-blue-100 dark:bg-blue-500/10 dark:text-blue-100 dark:ring-blue-500/30',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-100 dark:ring-emerald-500/30',
  warning: 'bg-amber-50 text-amber-700 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-100 dark:ring-amber-500/30',
  error: 'bg-rose-50 text-rose-700 ring-rose-100 dark:bg-rose-500/10 dark:text-rose-100 dark:ring-rose-500/30'
};
</script>

<template>
  <div class="rounded-2xl p-4 text-sm ring-1 ring-inset" :class="styles[props.type]">
    <p v-if="props.title" class="font-semibold">{{ props.title }}</p>
    <p><slot /></p>
  </div>
</template>
