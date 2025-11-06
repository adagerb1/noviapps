import { computed, ref, watch } from 'vue';

export interface UseSearchOptions {
  initialValue?: string;
  minLength?: number;
  debounceMs?: number;
}

export const useSearch = (options: UseSearchOptions = {}) => {
  const { initialValue = '', minLength = 2, debounceMs = 300 } = options;
  const query = ref(initialValue);
  const debouncedQuery = ref(initialValue);
  const timer = ref<number>();

  watch(
    query,
    (value) => {
      if (typeof window === 'undefined') {
        debouncedQuery.value = value.trim();
        return;
      }

      window.clearTimeout(timer.value);
      timer.value = window.setTimeout(() => {
        debouncedQuery.value = value.trim();
      }, debounceMs);
    },
    { immediate: true }
  );

  const isActive = computed(() => debouncedQuery.value.length >= minLength);

  const reset = () => {
    query.value = '';
    debouncedQuery.value = '';
  };

  return {
    query,
    debouncedQuery,
    isActive,
    reset
  };
};
