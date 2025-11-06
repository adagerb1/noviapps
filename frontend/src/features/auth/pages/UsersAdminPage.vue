<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import BaseButton from '@/components/ui/BaseButton.vue';
import BaseTable from '@/components/ui/BaseTable.vue';
import BaseModal from '@/components/ui/BaseModal.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import UserRoleBadge from '@/features/auth/components/UserRoleBadge.vue';
import UserForm from '@/features/auth/components/UserForm.vue';
import { useUsersStore } from '@/features/auth/stores/users';
import type { UserRole } from '@/services/api/types';

const store = useUsersStore();
const showModal = ref(false);
const roleEditing = ref<Record<number, UserRole[]>>({});
const savingRoles = ref<number | null>(null);
const modalError = ref<string | null>(null);

const columns = [
  { key: 'name', label: 'Nombre' },
  { key: 'email', label: 'Correo' },
  { key: 'roles', label: 'Roles' },
  { key: 'acciones', label: 'Acciones', align: 'right' as const }
];

onMounted(() => {
  store.fetchAll();
});

const sortedUsers = computed(() =>
  [...store.items].sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }))
);

const toggleRole = (userId: number, role: UserRole) => {
  const current = roleEditing.value[userId] ?? [...(store.items.find((u) => u.id === userId)?.roles ?? [])];

  if (current.includes(role)) {
    roleEditing.value[userId] = current.filter((item) => item !== role);
  } else {
    roleEditing.value[userId] = [...current, role];
  }
};

const isRoleSelected = (userId: number, role: UserRole) => {
  const source = roleEditing.value[userId] ?? store.items.find((u) => u.id === userId)?.roles ?? [];
  return source.includes(role);
};

const saveRoles = async (userId: number) => {
  savingRoles.value = userId;

  try {
    const roles = roleEditing.value[userId] ?? store.items.find((u) => u.id === userId)?.roles ?? [];
    await store.updateRoles(userId, roles);
  } catch (error) {
    modalError.value = error instanceof Error ? error.message : 'No fue posible guardar los cambios.';
  } finally {
    savingRoles.value = null;
  }
};

const handleCreate = async (payload: { name: string; email: string; password?: string; roles: UserRole[] }) => {
  modalError.value = null;
  try {
    await store.create(payload);
    showModal.value = false;
  } catch (error) {
    modalError.value = error instanceof Error ? error.message : 'No fue posible crear el usuario.';
  }
};

const roleOptions: { id: UserRole; label: string }[] = [
  { id: 'admin', label: 'Admin' },
  { id: 'empleada', label: 'Operativo' },
  { id: 'novia', label: 'Novia' }
];
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Usuarios</h1>
        <p class="text-sm text-slate-500">Administra accesos, roles y credenciales del equipo.</p>
      </div>
      <BaseButton @click="showModal = true">Nuevo usuario</BaseButton>
    </header>

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <BaseTable :columns="columns">
      <tr
        v-for="user in sortedUsers"
        :key="user.id"
        class="odd:bg-white even:bg-slate-50/60 dark:odd:bg-slate-900 dark:even:bg-slate-900/80"
      >
        <td class="px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100">{{ user.name }}</td>
        <td class="px-4 py-3 text-sm text-slate-500">{{ user.email }}</td>
        <td class="px-4 py-3">
          <div class="flex flex-wrap gap-2">
            <UserRoleBadge v-for="role in user.roles" :key="role" :role="role" />
          </div>
        </td>
        <td class="px-4 py-3">
          <div class="flex flex-wrap justify-end gap-2 text-xs">
            <button
              v-for="role in roleOptions"
              :key="role.id"
              type="button"
              class="rounded-full border px-3 py-1 font-medium transition hover:border-primary-400 hover:text-primary-600"
              :class="[
                isRoleSelected(user.id, role.id)
                  ? 'border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-500/10'
                  : 'border-slate-300 text-slate-500'
              ]"
              @click="toggleRole(user.id, role.id)"
            >
              {{ role.label }}
            </button>
            <BaseButton
              size="xs"
              variant="ghost"
              :loading="savingRoles === user.id"
              @click="saveRoles(user.id)"
            >
              Guardar
            </BaseButton>
          </div>
        </td>
      </tr>
    </BaseTable>

    <BaseModal v-model="showModal" title="Crear nuevo usuario">
      <template #default>
        <UserForm @submit="handleCreate" />
        <BaseAlert v-if="modalError" type="error" class="mt-4">{{ modalError }}</BaseAlert>
      </template>
    </BaseModal>
  </section>
</template>
