/**
 * Lost & Found feature service.
 *
 * Feature-level API calls for the lost-found module. Request/response shapes
 * are derived from the backend OpenAPI contract:
 *   https://pawguard-backend-mqri.onrender.com/redoc
 *
 * Reports are auth-gated on the live backend (`public:read` to view, any
 * authenticated user may report), so the HTTP client attaches the bearer
 * token automatically. Callers must handle `401` (sign-in required) and `403`
 * (missing permission) gracefully.
 *
 * NOTE: the backend exposes NO single-resource GET endpoint for reports —
 * only the paginated list routes (`/lost-found/lost` and `/lost-found/found`).
 * `getReportById` therefore fetches both lists and finds the report by id.
 */

import { API_ROUTES, apiGetPage, apiPost } from "@/lib/api";
import type {
  FoundReportCreate,
  FoundReportResponse,
  LostFoundQueryParams,
  LostReportCreate,
  LostReportResponse,
  OwnershipClaimSubmit,
  Page,
  ReportMatchResponse,
} from "@/lib/api";
import type { LostFoundCase, LostFoundKind } from "@/types";
import { foundReportToCase, lostReportToCase } from "./mapper";

/** One list page of display-ready cases for the given kind. */
async function listCases(
  kind: LostFoundKind,
  params?: LostFoundQueryParams
): Promise<Page<LostFoundCase>> {
  if (kind === "lost") {
    const page = await apiGetPage<LostReportResponse>(
      API_ROUTES.lostFound.lost,
      params
    );
    return { ...page, items: page.items.map(lostReportToCase) };
  }
  const page = await apiGetPage<FoundReportResponse>(
    API_ROUTES.lostFound.found,
    params
  );
  return { ...page, items: page.items.map(foundReportToCase) };
}

export const lostFoundService = {
  /** `GET /lost-found/lost` — paginated, searchable list of lost-pet reports. */
  listLost(params?: LostFoundQueryParams): Promise<Page<LostReportResponse>> {
    return apiGetPage<LostReportResponse>(API_ROUTES.lostFound.lost, params);
  },

  /** `GET /lost-found/found` — paginated, searchable list of found reports. */
  listFound(params?: LostFoundQueryParams): Promise<Page<FoundReportResponse>> {
    return apiGetPage<FoundReportResponse>(API_ROUTES.lostFound.found, params);
  },

  /**
   * `GET /lost-found/lost|found` — display-ready page for the given kind.
   * Maps every report through the DTO→display adapter.
   */
  getReports(
    kind: LostFoundKind,
    params?: LostFoundQueryParams
  ): Promise<Page<LostFoundCase>> {
    return listCases(kind, params);
  },

  /**
   * No single-resource GET exists on the backend, so a report is located by
   * fetching both lists (page size 100, the API maximum) and matching the id.
   * Returns `null` when no report matches.
   */
  async getReportById(id: string): Promise<LostFoundCase | null> {
    const [lostPage, foundPage] = await Promise.all([
      lostFoundService.listLost({ page_size: 100 }),
      lostFoundService.listFound({ page_size: 100 }),
    ]);
    const lost = lostPage.items.find((report) => report.id === id);
    if (lost) return lostReportToCase(lost);
    const found = foundPage.items.find((report) => report.id === id);
    if (found) return foundReportToCase(found);
    return null;
  },

  /** Latest reports of the same kind, used as related cases for a detail page. */
  async getRelatedCases(
    id: string,
    kind: LostFoundKind,
    limit = 4
  ): Promise<LostFoundCase[]> {
    const page = await listCases(kind, {
      page_size: limit + 1,
      sort_by: "created_at",
      sort_order: "desc",
    });
    return page.items.filter((item) => item.id !== id).slice(0, limit);
  },

  /** `POST /lost-found/lost` — report a lost pet. */
  reportLostPet(data: LostReportCreate): Promise<LostReportResponse> {
    return apiPost<LostReportResponse>(API_ROUTES.lostFound.lost, data);
  },

  /** `POST /lost-found/found` — report a found roaming animal. */
  reportFoundPet(data: FoundReportCreate): Promise<FoundReportResponse> {
    return apiPost<FoundReportResponse>(API_ROUTES.lostFound.found, data);
  },

  /**
   * `GET /lost-found/lost/{report_id}/matches` — potential matches for a lost
   * report (the owner, or any user with `public:read`).
   */
  getMatches(
    reportId: string,
    params?: LostFoundQueryParams
  ): Promise<Page<ReportMatchResponse>> {
    return apiGetPage<ReportMatchResponse>(
      API_ROUTES.lostFound.matches(reportId),
      params
    );
  },

  /**
   * `POST /lost-found/matches/{match_id}/claim` — submit ownership-proof
   * documents against a match (only the reporters of either side may claim).
   */
  claimMatch(
    matchId: string,
    data: OwnershipClaimSubmit
  ): Promise<ReportMatchResponse> {
    return apiPost<ReportMatchResponse>(
      API_ROUTES.lostFound.claimMatch(matchId),
      data
    );
  },
};

export type {
  FoundReportCreate,
  FoundReportResponse,
  LostFoundCase,
  LostFoundQueryParams,
  LostFoundKind,
  LostReportCreate,
  LostReportResponse,
  OwnershipClaimSubmit,
  Page,
  ReportMatchResponse,
};
