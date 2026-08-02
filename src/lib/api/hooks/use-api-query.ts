"use client";

import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { API_DEFAULT_RETRY, API_STALE_TIME_MS } from "../constants";
import { normalizeError, type ApiError } from "../errors";

export interface UseApiQueryOptions<TData, TSelected = TData> {
  /** React-query key — use `QUERY_KEYS` from `src/lib/api/constants.ts`. */
  queryKey: readonly unknown[];
  /** Data fetcher (typically an `apiGet`/`apiGetPage` call). */
  queryFn: () => Promise<TData>;
  /** Disable the query until a condition is met. */
  enabled?: boolean;
  /** Time the data is considered fresh (default 5 minutes). */
  staleTime?: number;
  /** Retry count on failure (default 1). */
  retry?: number | boolean;
  /** Transforms the data after fetching. */
  select?: (data: TData) => TSelected;
}

/**
 * Thin wrapper over `useQuery` that normalizes every failure to an `ApiError`
 * so `error.isUnauthorized` / `error.isNotFound` etc. are always available.
 */
export function useApiQuery<TData, TSelected = TData>(
  options: UseApiQueryOptions<TData, TSelected>
): UseQueryResult<TSelected, ApiError> {
  const {
    queryKey,
    queryFn,
    enabled,
    staleTime = API_STALE_TIME_MS,
    retry = API_DEFAULT_RETRY,
    select,
  } = options;

  return useQuery<TData, ApiError, TSelected>({
    queryKey,
    enabled,
    staleTime,
    retry,
    select,
    queryFn: async () => {
      try {
        return await queryFn();
      } catch (error) {
        throw normalizeError(error);
      }
    },
  });
}
