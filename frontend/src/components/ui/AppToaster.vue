<script setup lang="ts">
import { computed } from 'vue';
import { TransitionGroup } from 'vue';

import { useUiStore } from '@/stores/ui';

const uiStore = useUiStore();

const toasts = computed(() => uiStore.toasts);

const iconByType: Record<string, string> = {
  success: 'M5 13l4 4L19 7',
  error: 'M6 18L18 6M6 6l12 12',
  warning: 'M12 9v3m0 3h.01',
  info: 'M12 8h.01m-.01 4v4h0'
};
</script>

<template>
  <Teleport to="body">
    <div class="pointer-events-none fixed inset-0 z-[1000] flex items-start justify-end px-4 py-6 sm:p-6">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <TransitionGroup name="toast" tag="div">
          <div
            v-for="toast in toasts"
            :key="toast.id"
            class="pointer-events-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-lg ring-1 ring-black/5 dark:border-slate-700 dark:bg-slate-900"
          >
            <div class="flex items-start gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-full"
                :class="{
                  'bg-emerald-100 text-emerald-600': toast.type === 'success',
                  'bg-amber-100 text-amber-600': toast.type === 'warning',
                  'bg-blue-100 text-blue-600': toast.type === 'info',
                  'bg-rose-100 text-rose-600': toast.type === 'error'
                }"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-5 w-5">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="iconByType[toast.type]" />
                </svg>
              </div>
              <div class="flex-1 space-y-1">
                <p class="text-sm font-semibold text-slate-800 dark:text-slate-100">{{ toast.title }}</p>
                <p class="text-sm text-slate-600 dark:text-slate-300">{{ toast.message }}</p>
              </div>
              <button
                type="button"
                class="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-slate-500 dark:hover:bg-slate-800"
                @click="uiStore.dismissToast(toast.id)"
              >
                <span class="sr-only">Cerrar notificación</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-4 w-4">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </TransitionGroup>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-12px) scale(0.95);
}
</style>
