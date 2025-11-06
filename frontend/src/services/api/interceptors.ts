import type { Pinia } from 'pinia';
import { setActivePinia } from 'pinia';

import apiClient from '../apiClient';
import { useAuthStore } from '@/stores/auth';
import { useUiStore } from '@/stores/ui';

export const registerApiInterceptors = (pinia: Pinia) => {
  apiClient.interceptors.request.use((config) => {
    setActivePinia(pinia);
    const authStore = useAuthStore();

    if (authStore.token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${authStore.token}`
      };
    }

    return config;
  });

  apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
      setActivePinia(pinia);
      const authStore = useAuthStore();
      const uiStore = useUiStore();

      const status = error.response?.status;

      if (status === 401) {
        authStore.clearSession();
      }

      const message =
        error.response?.data?.error?.message ??
        error.message ??
        'Ha ocurrido un error inesperado. Intenta nuevamente más tarde.';

      uiStore.pushToast({
        title: 'Error',
        message,
        type: 'error'
      });

      return Promise.reject(error);
    }
  );
};
