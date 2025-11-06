<script setup lang="ts">
defineProps<{
  columns: { key: string; label: string; align?: 'left' | 'center' | 'right' }[];
  zebra?: boolean;
}>();
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <table class="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
      <thead class="bg-slate-50/70 dark:bg-slate-900/60">
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
            :class="{
              'text-center': column.align === 'center',
              'text-right': column.align === 'right'
            }"
          >
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody
        class="divide-y divide-slate-200 dark:divide-slate-800 [&>tr:nth-child(odd)]:bg-white [&>tr:nth-child(even)]:bg-slate-50/80 dark:[&>tr:nth-child(odd)]:bg-slate-900 dark:[&>tr:nth-child(even)]:bg-slate-900/80"
      >
        <slot />
      </tbody>
    </table>
  </div>
</template>
