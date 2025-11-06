<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Bars3Icon, BellIcon, MoonIcon, SunIcon } from '@heroicons/vue/24/outline';

import { primaryNavigation, secondaryNavigation } from './navigation';
import { useAuthStore } from '@/stores/auth';
import { useEventStore } from '@/stores/event';
import { useUiStore } from '@/stores/ui';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const eventStore = useEventStore();
const uiStore = useUiStore();

const isMobileNavOpen = ref(false);

const allowedNavigation = computed(() =>
  primaryNavigation.filter((item) =>
    item.roles.length === 0 || item.roles.some((role) => authStore.hasRole(role))
  )
);

const allowedSecondaryNavigation = computed(() =>
  secondaryNavigation.filter((item) =>
    item.roles.length === 0 || item.roles.some((role) => authStore.hasRole(role))
  )
);

const currentBreadcrumbs = computed(() => {
  const crumbs = route.matched
    .filter((matched) => Boolean(matched.meta?.breadcrumb))
    .map((matched) => ({
      label: matched.meta.breadcrumb as string,
      to: { name: matched.name ?? undefined }
    }));
  return crumbs;
});

watch(
  () => route.fullPath,
  () => {
    isMobileNavOpen.value = false;
  }
);

const handleLogout = async () => {
  await authStore.logout();
  router.push({ name: 'login' });
};
</script>

<template>
  <div class="flex min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <aside
      class="fixed inset-y-0 left-0 z-30 w-72 border-r border-slate-200 bg-white/95 px-4 py-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 lg:static lg:flex lg:h-auto lg:w-64 lg:flex-col"
      :class="{ hidden: !isMobileNavOpen, 'flex': isMobileNavOpen }"
    >
      <div class="flex items-center justify-between gap-3 px-2">
        <RouterLink to="/" class="flex items-center gap-2 text-lg font-semibold text-primary-600">
          <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
            N
          </span>
          Noviapps
        </RouterLink>
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 lg:hidden"
          @click="isMobileNavOpen = false"
        >
          <span class="sr-only">Cerrar navegación</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m15 9-6 6m0-6 6 6" />
          </svg>
        </button>
      </div>
      <nav class="mt-8 flex-1 space-y-1">
        <RouterLink
          v-for="item in allowedNavigation"
          :key="item.name"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition"
          :class="[
            route.name === item.name
              ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/20 dark:text-primary-200'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          ]"
        >
          <component :is="item.icon" class="h-5 w-5" aria-hidden="true" />
          {{ item.label }}
        </RouterLink>
      </nav>
      <div class="space-y-2 pt-4">
        <h2 class="px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Acciones rápidas</h2>
        <RouterLink
          v-for="item in allowedSecondaryNavigation"
          :key="item.name"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <component :is="item.icon" class="h-5 w-5" aria-hidden="true" />
          {{ item.label }}
        </RouterLink>
      </div>
    </aside>
    <div class="flex flex-1 flex-col lg:pl-64">
      <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div class="flex h-16 items-center justify-between px-4 sm:px-6">
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 lg:hidden"
              @click="isMobileNavOpen = true"
            >
              <span class="sr-only">Abrir navegación</span>
              <Bars3Icon class="h-5 w-5" aria-hidden="true" />
            </button>
            <nav aria-label="Breadcrumb" class="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
              <RouterLink
                to="/"
                class="font-medium text-slate-600 transition hover:text-primary-600 dark:text-slate-300"
              >
                Inicio
              </RouterLink>
              <template v-for="crumb in currentBreadcrumbs" :key="crumb.label">
                <span aria-hidden="true">/</span>
                <RouterLink
                  v-if="crumb.to"
                  :to="crumb.to"
                  class="font-medium text-slate-600 transition hover:text-primary-600 dark:text-slate-300"
                >
                  {{ crumb.label }}
                </RouterLink>
                <span v-else class="font-medium text-slate-600 dark:text-slate-300">{{ crumb.label }}</span>
              </template>
            </nav>
          </div>
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <span class="sr-only">Ver notificaciones</span>
              <BellIcon class="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-slate-300 dark:hover:bg-slate-800"
              @click="uiStore.toggleTheme()"
            >
              <span class="sr-only">Cambiar tema</span>
              <component :is="uiStore.theme === 'dark' ? SunIcon : MoonIcon" class="h-5 w-5" aria-hidden="true" />
            </button>
            <div class="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left dark:border-slate-700 dark:bg-slate-900">
              <div>
                <p class="text-xs font-semibold uppercase text-slate-400">Evento</p>
                <p class="text-sm font-medium text-slate-700 dark:text-slate-100">
                  {{ eventStore.activeEvent?.name ?? 'Sin asignar' }}
                </p>
              </div>
              <div class="h-10 w-10 rounded-full bg-primary-500/10 text-sm font-semibold leading-10 text-primary-600 dark:bg-primary-500/20 dark:text-primary-200">
                <span class="sr-only">Usuario actual</span>
                {{ authStore.user?.name?.[0] ?? '?' }}
              </div>
            </div>
            <button
              type="button"
              class="inline-flex items-center rounded-lg border border-transparent bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
              @click="handleLogout"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>
      <main class="flex-1 bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:px-8">
        <slot />
      </main>
    </div>
  </div>
</template>
