import { ref, watch } from 'vue';

export const useDebounce = <T>(valueRef: { value: T }, delay = 250) => {
  const debounced = ref(valueRef.value) as { value: T };
  const timer = ref<number>();

  watch(
    () => valueRef.value,
    (value) => {
      if (typeof window === 'undefined') {
        debounced.value = value;
        return;
      }

      window.clearTimeout(timer.value);
      timer.value = window.setTimeout(() => {
        debounced.value = value;
      }, delay);
    },
    { immediate: true }
  );

  return debounced;
};
