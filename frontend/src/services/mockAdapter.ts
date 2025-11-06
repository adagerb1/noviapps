import type { ApiResponse } from './api/types';

const DEFAULT_DELAY = 220;

interface MockOptions {
  delay?: number;
  fail?: boolean;
  errorMessage?: string;
}

export function shouldUseMockApi() {
  if (typeof import.meta === 'undefined') {
    return true;
  }

  const flag = import.meta.env?.VITE_USE_MOCKS;
  return flag === undefined || flag === 'true';
}

export function mockApiResponse<T>(data: T, options: MockOptions = {}): Promise<ApiResponse<T>> {
  const { delay = DEFAULT_DELAY, fail = false, errorMessage = 'Servicio no disponible' } = options;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) {
        reject(new Error(errorMessage));
        return;
      }

      resolve({ ok: true, data });
    }, delay);
  });
}

export function simulateNetworkDelay(delay = DEFAULT_DELAY) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}
