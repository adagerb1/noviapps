<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    name: string;
    size?: 'sm' | 'md' | 'lg';
    imageUrl?: string;
  }>(),
  {
    size: 'md',
    imageUrl: undefined
  }
);

const initials = computed(() => props.name.split(' ').map((part) => part[0] ?? '').join('').slice(0, 2).toUpperCase());

const sizeClasses: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-16 w-16 text-lg'
};
</script>

<template>
  <div
    v-if="props.imageUrl"
    class="overflow-hidden rounded-full border border-white/20 shadow-inner"
    :class="sizeClasses[props.size]"
  >
    <img :src="props.imageUrl" :alt="props.name" class="h-full w-full object-cover" />
  </div>
  <div
    v-else
    class="flex items-center justify-center rounded-full bg-primary-500/10 font-semibold text-primary-600 dark:bg-primary-500/20 dark:text-primary-200"
    :class="sizeClasses[props.size]"
  >
    {{ initials }}
  </div>
</template>
