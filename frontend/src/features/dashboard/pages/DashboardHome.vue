<script setup lang="ts">
import { computed } from 'vue';

const today = computed(() => new Intl.DateTimeFormat('es-CO', { dateStyle: 'full' }).format(new Date()));
</script>

<template>
  <section class="space-y-6">
    <header class="space-y-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Resumen</p>
      <h1 class="text-3xl font-bold text-slate-900">Bienvenida a Noviapps</h1>
      <p class="text-slate-600">Hoy es {{ today }}</p>
    </header>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-sm font-medium text-slate-500">Estado del proyecto</h2>
        <p class="mt-2 text-2xl font-semibold text-slate-900">MVP en preparación</p>
        <p class="mt-2 text-sm text-slate-500">Configura los módulos clave para comenzar la gestión integral del evento.</p>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-sm font-medium text-slate-500">Próximos pasos</h2>
        <ul class="mt-3 space-y-2 text-sm text-slate-600">
          <li>✔️ Configurar autenticación y roles</li>
          <li>✔️ Definir layout base y navegación</li>
          <li>⬜ Conectar con API `get_*`/`set_*`</li>
        </ul>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-sm font-medium text-slate-500">Documentación</h2>
        <p class="mt-2 text-sm text-slate-600">Consulta el roadmap para priorizar los siguientes módulos funcionales.</p>
      </div>
    </div>
  </section>
</template>
