<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

import { useUiStore } from '@/stores/ui';

const route = useRoute();
const uiStore = useUiStore();
const showMenu = ref(false);

const breadcrumbs = computed(() =>
  route.matched
    .filter((record) => record.meta?.breadcrumb)
    .map((record) => record.meta?.breadcrumb as string)
);

watch(
  () => route.fullPath,
  () => {
    showMenu.value = false;
  }
);
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <header class="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <RouterLink to="/portal" class="text-lg font-semibold text-primary-600">Mi boda</RouterLink>
        <nav class="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 sm:flex">
          <RouterLink to="/portal" class="transition hover:text-primary-600">Inicio</RouterLink>
          <RouterLink to="/portal/sugerencias" class="transition hover:text-primary-600">Sugerencias</RouterLink>
          <RouterLink to="/portal/pagos" class="transition hover:text-primary-600">Pagos</RouterLink>
        </nav>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            @click="uiStore.toggleTheme()"
          >
            <span class="sr-only">Cambiar tema</span>
            <svg
              v-if="uiStore.theme === 'dark'"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364-.707.707M6.343 17.657l-.707.707m12.728 0-.707-.707M6.343 6.343l-.707-.707" />
              <circle cx="12" cy="12" r="4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 sm:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            @click="showMenu = !showMenu"
          >
            <span class="sr-only">Abrir menú</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      <div v-if="showMenu" class="border-t border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900 sm:hidden">
        <nav class="flex flex-col gap-2">
          <RouterLink to="/portal" class="transition hover:text-primary-600">Inicio</RouterLink>
          <RouterLink to="/portal/sugerencias" class="transition hover:text-primary-600">Sugerencias</RouterLink>
          <RouterLink to="/portal/pagos" class="transition hover:text-primary-600">Pagos</RouterLink>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div v-if="breadcrumbs.length" class="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <template v-for="crumb in breadcrumbs" :key="crumb">
          <span v-if="crumb !== breadcrumbs[0]" aria-hidden="true">/</span>
          <span>{{ crumb }}</span>
        </template>
      </div>
      <slot />
    </main>
  </div>
</template>
