<script setup lang="ts">
import { computed } from 'vue';

const year = computed(() => new Date().getFullYear());
</script>

<template>
  <div class="flex min-h-screen flex-col bg-gradient-to-br from-primary-50 via-white to-slate-100">
    <div class="flex flex-1 items-center justify-center px-6 py-10">
      <div class="w-full max-w-md space-y-8 rounded-3xl border border-white/50 bg-white/90 p-10 shadow-xl backdrop-blur">
        <div class="space-y-3 text-center">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-500">Noviapps</p>
          <h1 class="text-2xl font-semibold text-slate-900">Gestiona tu evento con confianza</h1>
          <p class="text-sm text-slate-500">
            Inicia sesión para acceder al panel de control y coordinar cada detalle de la boda.
          </p>
        </div>
        <slot />
      </div>
    </div>
    <footer class="px-6 py-4 text-center text-sm text-slate-400">
      © {{ year }} Noviapps. Todos los derechos reservados.
    </footer>
  </div>
</template>
