<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label?: string;
    id?: string;
    error?: string;
    hint?: string;
    options: { label: string; value: string | number }[];
  }>(),
  {
    label: undefined,
    id: undefined,
    error: undefined,
    hint: undefined
  }
);

const modelValue = defineModel<string | number | null>({ default: '' });
</script>

<template>
  <label v-if="props.label" :for="props.id" class="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
    {{ props.label }}
  </label>
  <select
    :id="props.id"
    v-model="modelValue"
    class="block w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-primary-400"
    :aria-invalid="Boolean(props.error)"
    :aria-describedby="props.hint ? `${props.id}-hint` : undefined"
  >
    <option value="" disabled hidden>Selecciona una opción</option>
    <option v-for="option in props.options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
  <p v-if="props.hint && !props.error" :id="`${props.id}-hint`" class="mt-1 text-xs text-slate-500">{{ props.hint }}</p>
  <p v-if="props.error" class="mt-1 text-xs font-semibold text-rose-500">{{ props.error }}</p>
</template>
