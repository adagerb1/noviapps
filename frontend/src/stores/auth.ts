import { defineStore } from 'pinia';

import type { ApiResponse, AuthSession, AuthUser } from '@/services/api/types';
import { login as loginRequest, logout as logoutRequest, me as meRequest } from '@/features/auth/services/authService';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  lastVerifiedAt: number | null;
  sessionRestored: boolean;
  verifying: boolean;
}

interface LoginPayload {
  email: string;
  password: string;
}

const STORAGE_KEY = 'noviapps.auth';
const SESSION_TTL_MS = 5 * 60 * 1000; // 5 minutos

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    token: null,
    user: null,
    lastVerifiedAt: null,
    sessionRestored: false,
    verifying: false
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    hasRole: (state) => (role: string) => state.user?.roles.includes(role) ?? false,
    hasAnyRole: (state) => (roles: string[] = []) =>
      roles.length === 0 || roles.some((role) => state.user?.roles.includes(role)),
    primaryRole: (state) => state.user?.roles[0] ?? null
  },
  actions: {
    hydrateFromStorage() {
      if (this.sessionRestored || typeof window === 'undefined') {
        return;
      }

      const raw = window.localStorage.getItem(STORAGE_KEY);

      if (!raw) {
        this.sessionRestored = true;
        return;
      }

      try {
        const stored = JSON.parse(raw) as Pick<AuthState, 'token' | 'user' | 'lastVerifiedAt'>;
        this.token = stored.token;
        this.user = stored.user;
        this.lastVerifiedAt = stored.lastVerifiedAt ?? null;
      } catch (error) {
        window.localStorage.removeItem(STORAGE_KEY);
      }

      this.sessionRestored = true;
    },
    persistSession(clear = false) {
      if (typeof window === 'undefined') {
        return;
      }

      if (clear || !this.token) {
        window.localStorage.removeItem(STORAGE_KEY);
        return;
      }

      const payload: Pick<AuthState, 'token' | 'user' | 'lastVerifiedAt'> = {
        token: this.token,
        user: this.user,
        lastVerifiedAt: this.lastVerifiedAt
      };

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    },
    setSession(token: string, user: AuthUser, lastVerifiedAt: number | null = Date.now()) {
      this.token = token;
      this.user = user;
      this.lastVerifiedAt = lastVerifiedAt;
      this.persistSession();
    },
    clearSession() {
      this.token = null;
      this.user = null;
      this.lastVerifiedAt = null;
      this.persistSession(true);
    },
    async login(payload: LoginPayload) {
      const data = await loginRequest(payload);

      if (!data.ok) {
        throw new Error(data.error?.message ?? 'Credenciales inválidas.');
      }

      this.setSession(data.data.token, data.data.user);
      return data.data.user;
    },
    async logout() {
      await logoutRequest().catch(() => undefined);

      this.clearSession();
    },
    async fetchCurrentUser(force = false) {
      if (!this.token) {
        return null;
      }

      if (
        !force &&
        this.user &&
        this.lastVerifiedAt &&
        Date.now() - this.lastVerifiedAt < SESSION_TTL_MS
      ) {
        return this.user;
      }

      this.verifying = true;
      try {
        const data = await meRequest();

        if (!data.ok) {
          throw new Error(data.error?.message ?? 'No fue posible validar la sesión.');
        }

        this.setSession(this.token!, data.data);
        return data.data;
      } catch (error) {
        this.clearSession();
        throw error;
      } finally {
        this.verifying = false;
      }
    },
    async ensureCurrentUser(force = false) {
      if (!this.token) {
        return null;
      }

      return this.fetchCurrentUser(force).catch(() => null);
    }
  }
});
