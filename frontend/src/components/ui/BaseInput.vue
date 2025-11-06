<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    label?: string;
    id?: string;
    error?: string;
    type?: string;
    hint?: string;
    multiline?: boolean;
    rows?: number;
  }>(),
  {
    label: undefined,
    id: undefined,
    error: undefined,
    type: 'text',
    hint: undefined,
    multiline: false,
    rows: 4
  }
);

const modelValue = defineModel<string | number | null>({ default: '' });

const inputTag = computed(() => (props.multiline ? 'textarea' : 'input'));
</script>

<template>
  <label v-if="props.label" :for="props.id" class="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
    {{ props.label }}
  </label>
  <component
    :is="inputTag"
    :id="props.id"
    v-model="modelValue"
    :type="props.type"
    :rows="props.multiline ? props.rows : undefined"
    class="block w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-primary-400"
    :aria-invalid="Boolean(props.error)"
    :aria-describedby="props.hint ? `${props.id}-hint` : undefined"
  />
  <p v-if="props.hint && !props.error" :id="`${props.id}-hint`" class="mt-1 text-xs text-slate-500">{{ props.hint }}</p>
  <p v-if="props.error" class="mt-1 text-xs font-semibold text-rose-500">{{ props.error }}</p>
</template>
