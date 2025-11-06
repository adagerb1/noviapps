<script setup lang="ts">
const props = defineProps<{
  tabs: { id: string; label: string; disabled?: boolean }[];
  modelValue: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const selectTab = (id: string) => {
  if (props.modelValue === id) return;
  emit('update:modelValue', id);
};
</script>

<template>
  <div>
    <div class="flex gap-2 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/60">
      <button
        v-for="tab in props.tabs"
        :key="tab.id"
        type="button"
        class="flex-1 rounded-xl px-4 py-2 text-sm font-medium transition"
        :disabled="tab.disabled"
        :class="[
          tab.id === props.modelValue
            ? 'bg-white shadow text-primary-600 dark:bg-slate-900'
            : 'text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-slate-100',
          tab.disabled ? 'opacity-50 cursor-not-allowed' : ''
        ]"
        @click="selectTab(tab.id)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div class="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <slot />
    </div>
  </div>
</template>
