import { defineStore } from 'pinia';

export type Theme = 'light' | 'dark';
export type ToastType = 'success' | 'info' | 'warning' | 'error';

export interface ToastPayload {
  id?: number;
  title: string;
  message: string;
  type?: ToastType;
  duration?: number;
}

interface Toast extends ToastPayload {
  id: number;
  type: ToastType;
}

interface UiState {
  theme: Theme;
  toasts: Toast[];
  loadingStack: number;
}

const THEME_KEY = 'noviapps.theme';

export const useUiStore = defineStore('ui', {
  state: (): UiState => ({
    theme: 'light',
    toasts: [],
    loadingStack: 0
  }),
  getters: {
    isLoading: (state) => state.loadingStack > 0
  },
  actions: {
    initializeTheme() {
      if (typeof window === 'undefined') {
        return;
      }

      const storedTheme = window.localStorage.getItem(THEME_KEY) as Theme | null;
      if (storedTheme) {
        this.setTheme(storedTheme);
        return;
      }

      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      this.setTheme(prefersDark ? 'dark' : 'light');
    },
    setTheme(theme: Theme) {
      this.theme = theme;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(THEME_KEY, theme);
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.documentElement.style.setProperty('color-scheme', theme);
      }
    },
    toggleTheme() {
      this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
    },
    startLoading() {
      this.loadingStack += 1;
    },
    stopLoading() {
      this.loadingStack = Math.max(0, this.loadingStack - 1);
    },
    pushToast({ id, title, message, type = 'info', duration = 4000 }: ToastPayload) {
      const toastId = id ?? Date.now();
      this.toasts.push({ id: toastId, title, message, type });

      if (duration > 0 && typeof window !== 'undefined') {
        window.setTimeout(() => this.dismissToast(toastId), duration);
      }
    },
    dismissToast(id: number) {
      this.toasts = this.toasts.filter((toast) => toast.id !== id);
    }
  }
});
