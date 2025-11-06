<script setup lang="ts">
import type { TimelineEvent } from '@/services/api/types';

const props = defineProps<{
  event: TimelineEvent;
}>();

const typeColor: Record<TimelineEvent['tipo'], string> = {
  interaccion: 'bg-sky-500',
  acta: 'bg-violet-500',
  respuesta: 'bg-emerald-500'
};
</script>

<template>
  <li class="relative pl-8">
    <span class="absolute left-0 top-2 h-3 w-3 rounded-full" :class="typeColor[props.event.tipo]"></span>
    <p class="text-xs uppercase tracking-wide text-slate-400">{{ new Date(props.event.createdAt).toLocaleString() }}</p>
    <p class="text-sm font-semibold text-slate-900 dark:text-slate-50">{{ props.event.titulo }}</p>
    <p class="text-sm text-slate-500">{{ props.event.descripcion }}</p>
  </li>
</template>
