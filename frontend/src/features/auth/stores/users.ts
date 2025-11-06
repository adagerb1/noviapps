import { defineStore } from 'pinia';

import type { AuthUser, UserRole } from '@/services/api/types';
import { createUser, listUsers, updateUserRoles } from '@/features/auth/services/authService';

interface UsersState {
  items: AuthUser[];
  loading: boolean;
  error: string | null;
}

interface CreateUserForm {
  name: string;
  email: string;
  roles: UserRole[];
  password?: string;
}

export const useUsersStore = defineStore('users', {
  state: (): UsersState => ({
    items: [],
    loading: false,
    error: null
  }),
  getters: {
    admins: (state) => state.items.filter((user) => user.roles.includes('admin')),
    portalUsers: (state) => state.items.filter((user) => user.roles.includes('novia'))
  },
  actions: {
    async fetchAll() {
      this.loading = true;
      this.error = null;

      try {
        const response = await listUsers();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener los usuarios.');
        }

        this.items = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado.';
      } finally {
        this.loading = false;
      }
    },
    async create(payload: CreateUserForm) {
      const response = await createUser(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible crear el usuario.');
      }

      this.items.push(response.data);
      return response.data;
    },
    async updateRoles(userId: number, roles: UserRole[]) {
      const response = await updateUserRoles(userId, roles);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible actualizar los roles.');
      }

      const index = this.items.findIndex((user) => user.id === userId);

      if (index !== -1) {
        this.items[index] = response.data;
      }

      return response.data;
    }
  }
});
