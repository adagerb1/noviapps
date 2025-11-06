<script setup lang="ts">
import BaseBadge from '@/components/ui/BaseBadge.vue';
import type { Proveedor, ComisionResumen } from '@/services/api/types';

const props = defineProps<{
  proveedor: Proveedor;
  resumen?: ComisionResumen | null;
}>();
</script>

<template>
  <article class="space-y-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
    <header class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-50">{{ props.proveedor.nombre }}</h3>
        <p class="text-sm text-slate-500">{{ props.proveedor.categoria ?? 'Sin categoría' }}</p>
      </div>
      <BaseBadge color="info">{{ props.proveedor.comisionTipo ?? 'sin comisión' }}</BaseBadge>
    </header>

    <dl class="space-y-1 text-sm text-slate-600 dark:text-slate-300">
      <div class="flex justify-between"><dt>Contacto</dt><dd>{{ props.proveedor.contacto }}</dd></div>
      <div v-if="props.proveedor.telefono" class="flex justify-between"><dt>Teléfono</dt><dd>{{ props.proveedor.telefono }}</dd></div>
      <div v-if="props.proveedor.email" class="flex justify-between"><dt>Email</dt><dd>{{ props.proveedor.email }}</dd></div>
      <div v-if="props.resumen" class="flex justify-between">
        <dt>Total comisiones</dt>
        <dd>{{ new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(props.resumen.totalComision) }}</dd>
      </div>
    </dl>

    <p v-if="props.proveedor.notas" class="text-sm text-slate-500">{{ props.proveedor.notas }}</p>
  </article>
</template>
