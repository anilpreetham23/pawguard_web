/**
 * PawGuard API layer — public barrel.
 *
 * Everything a feature module needs lives behind `@/lib/api`:
 *
 * ```ts
 * import { apiGet, apiGetPage, ApiError } from "@/lib/api";
 * import { getErrorMessage, QUERY_KEYS } from "@/lib/api";
 * import { useApiQuery } from "@/lib/api";
 * ```
 *
 * Feature services live in `@/services/api/<module>` and build on this layer.
 */

export { env, apiConfig, type ApiConfig } from "./config";
export {
  API_DEFAULT_RETRY,
  API_HEADERS,
  API_ROUTES,
  API_STALE_TIME_MS,
  API_TIMEOUT_MS,
  API_UPLOAD_TIMEOUT_MS,
  AUTH_TOKEN_STORAGE_KEYS,
  QUERY_KEYS,
} from "./constants";
export {
  ApiError,
  getErrorMessage,
  getFieldErrors,
  isApiError,
  isRetryableError,
  normalizeError,
  type ApiErrorKind,
} from "./errors";
export type {
  AdoptionApplicationCreate,
  AdoptionApplicationResponse,
  AdoptionStatus,
  ApiErrorDetail,
  ApiResponse,
  AuthTokens,
  AuthUser,
  BlogPostResponse,
  ContactLocationResponse,
  ContentStatus,
  DeviceContext,
  DeviceType,
  DogProfileResponse,
  DogQueryParams,
  DogStatus,
  DonationCreate,
  DonationOrderResponse,
  DonationQueryParams,
  DonationResponse,
  DonationStatus,
  DonationStatusUpdate,
  DonationType,
  DonationVerifyRequest,
  DonorProfileCreate,
  DonorProfileResponse,
  DonorProfileUpdate,
  DownloadUrlResponse,
  FAQEntryResponse,
  FieldValidationError,
  FoundReportCreate,
  FoundReportResponse,
  LoginRequest,
  LoginResponse,
  LoginResult,
  LostFoundQueryParams,
  LostFoundReportStatus,
  LostReportCreate,
  LostReportResponse,
  MFARequiredResponse,
  MFAVerifyRequest,
  Page,
  PaginatedResponse,
  PaginationMeta,
  PaginationParams,
  PublicHeroStats,
  QueryParams,
  RefreshRequest,
  RefreshResponse,
  RequestOptions,
  RescueDispatchResponse,
  RescueQueryParams,
  RescueReportResponse,
  RescueRequestCreate,
  RescueRequestResponse,
  RescueStatus,
  SortParams,
  Species,
  SponsorshipCreate,
  SponsorshipResponse,
  SponsorshipStatus,
  SponsorshipStatusUpdate,
  SuccessResponse,
  SuccessStoryResponse,
  ServiceFeedbackCreate,
  ServiceFeedbackResponse,
  UserProfile,
  VeterinaryPartnerResponse,
  VolunteerProfileCreate,
  VolunteerProfileResponse,
  VolunteerStatus,
} from "./types";
export {
  buildQueryString,
  buildUrl,
  getApiUrl,
} from "./url";
export {
  clampPage,
  getEmptyPaginationMeta,
  getPageCount,
  getPageOffset,
  getPageRange,
  getPaginationParams,
} from "./pagination";
export {
  formatApiDate,
  parseApiDate,
  toApiDate,
  toApiDateTime,
} from "./date";
export {
  apiDelete,
  apiGet,
  apiGetPage,
  apiPatch,
  apiPost,
  apiPut,
  httpClient,
  type ApiRequestConfig,
} from "./client";
export * as auth from "./auth";
export * from "./hooks";
