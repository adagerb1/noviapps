<script setup lang="ts">
import { onMounted, ref } from 'vue';

import BaseButton from '@/components/ui/BaseButton.vue';
import BaseModal from '@/components/ui/BaseModal.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import ProveedorCard from '@/features/proveedores/components/ProveedorCard.vue';
import ComisionForm from '@/features/proveedores/components/ComisionForm.vue';
import ProveedorForm from '@/features/proveedores/components/ProveedorForm.vue';
import { useProveedoresStore } from '@/features/proveedores/stores/proveedores';

const store = useProveedoresStore();
const showComisionModal = ref<{ open: boolean; proveedorId: number | null }>({ open: false, proveedorId: null });
const showProveedorModal = ref(false);

onMounted(() => {
  store.fetchAll();
});

const openComision = (id: number) => {
  showComisionModal.value = { open: true, proveedorId: id };
};

const handleComision = async (payload: { proveedorId: number; tipo: 'porcentaje' | 'valor'; valor: number }) => {
  await store.actualizarComision(payload);
  showComisionModal.value = { open: false, proveedorId: null };
};

const handleProveedor = async (payload: any) => {
  await store.guardarProveedor({
    id: Date.now(),
    nombre: payload.nombre,
    contacto: payload.contacto,
    categoria: payload.categoria,
    telefono: payload.telefono,
    email: payload.email,
    comisionTipo: 'porcentaje',
    comisionValor: 0,
    notas: payload.notas
  });
  showProveedorModal.value = false;
};
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Proveedores</h1>
        <p class="text-sm text-slate-500">Gestiona datos de contacto y comisiones asociadas.</p>
      </div>
      <BaseButton variant="ghost" @click="showProveedorModal = true">Nuevo proveedor</BaseButton>
    </header>

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <ProveedorCard
        v-for="proveedor in store.filtrados"
        :key="proveedor.id"
        :proveedor="proveedor"
        :resumen="store.resumenComision(proveedor.id)"
      />
    </div>

    <div class="flex justify-end">
      <BaseButton variant="secondary" @click="openComision(store.items[0]?.id ?? 0)">Configurar comisión</BaseButton>
    </div>

    <BaseModal v-model="showComisionModal.open" title="Configurar comisión">
      <ComisionForm
        v-if="showComisionModal.proveedorId"
        :proveedor-id="showComisionModal.proveedorId"
        @submit="handleComision"
      />
    </BaseModal>

    <BaseModal v-model="showProveedorModal" title="Registrar proveedor">
      <ProveedorForm @submit="handleProveedor" />
    </BaseModal>
  </section>
</template>
