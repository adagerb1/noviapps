import type { PaginationParams, PaginatedResponse } from './types';

export const buildQueryString = (params: Record<string, unknown>): string => {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');

  return query ? `?${query}` : '';
};

export const createPaginationParams = (
  params: PaginationParams = {},
  defaults: Required<Pick<PaginationParams, 'page' | 'perPage'>> = { page: 1, perPage: 20 }
) => ({
  page: params.page ?? defaults.page,
  perPage: params.perPage ?? defaults.perPage,
  sortBy: params.sortBy,
  sortDirection: params.sortDirection
});

export const mapPaginatedResponse = <T>(payload: PaginatedResponse<T>) => ({
  items: payload.items,
  total: payload.total,
  page: payload.page,
  perPage: payload.perPage,
  totalPages: Math.ceil(payload.total / payload.perPage)
});
