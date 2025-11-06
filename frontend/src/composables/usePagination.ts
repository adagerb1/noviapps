import { computed, ref } from 'vue';

export interface PaginationState {
  page: number;
  perPage: number;
  total: number;
}

export const usePagination = (initial: Partial<PaginationState> = {}) => {
  const page = ref(initial.page ?? 1);
  const perPage = ref(initial.perPage ?? 20);
  const total = ref(initial.total ?? 0);

  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / perPage.value)));
  const hasNextPage = computed(() => page.value < totalPages.value);
  const hasPreviousPage = computed(() => page.value > 1);

  const setPage = (value: number) => {
    page.value = Math.max(1, Math.min(value, totalPages.value));
  };

  const setPerPage = (value: number) => {
    perPage.value = Math.max(1, value);
    page.value = 1;
  };

  const setTotal = (value: number) => {
    total.value = Math.max(0, value);
    if (page.value > totalPages.value) {
      page.value = totalPages.value;
    }
  };

  const reset = () => {
    page.value = initial.page ?? 1;
    perPage.value = initial.perPage ?? 20;
    total.value = initial.total ?? 0;
  };

  return {
    page,
    perPage,
    total,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    setPage,
    setPerPage,
    setTotal,
    reset
  };
};
