<script setup lang="ts">
import { computed } from 'vue';

import BaseSelect from '@/components/ui/BaseSelect.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import type { Interaction, InteractionStatus } from '@/services/api/types';

const props = defineProps<{
  modelValue: {
    estado?: InteractionStatus;
    tipo?: Interaction['tipo'];
  };
}>();

const emits = defineEmits<{ 'update:modelValue': [value: { estado?: InteractionStatus; tipo?: Interaction['tipo'] }]; reset: [] }>();

const estadoOptions: { id: InteractionStatus; label: string }[] = [
  { id: 'abierta', label: 'Abiertas' },
  { id: 'en_progreso', label: 'En progreso' },
  { id: 'resuelta', label: 'Resueltas' },
  { id: 'cerrada', label: 'Cerradas' }
];

const tipoOptions: { id: Interaction['tipo']; label: string }[] = [
  { id: 'operativa', label: 'Operativa' },
  { id: 'sugerencia', label: 'Sugerencia' },
  { id: 'proveedor', label: 'Proveedor' }
];

const selectedEstado = computed({
  get: () => props.modelValue.estado ?? '',
  set: (value: InteractionStatus | '') => {
    emits('update:modelValue', { ...props.modelValue, estado: value || undefined });
  }
});

const selectedTipo = computed({
  get: () => props.modelValue.tipo ?? '',
  set: (value: Interaction['tipo'] | '') => {
    emits('update:modelValue', { ...props.modelValue, tipo: value || undefined });
  }
});

const resetFilters = () => {
  emits('update:modelValue', {});
  emits('reset');
};
</script>

<template>
  <div class="flex flex-col gap-3 md:flex-row md:items-end">
    <BaseSelect v-model="selectedEstado" :options="estadoOptions" placeholder="Estado" class="md:max-w-xs" />
    <BaseSelect v-model="selectedTipo" :options="tipoOptions" placeholder="Tipo" class="md:max-w-xs" />
    <BaseButton variant="ghost" @click="resetFilters">Limpiar filtros</BaseButton>
  </div>
</template>
