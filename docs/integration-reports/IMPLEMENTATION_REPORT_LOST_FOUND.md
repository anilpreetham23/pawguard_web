# Lost & Found Module — Live Backend Integration Report

**Date:** 2026-08-01
**Scope:** Lost & Found module (`/lost-found`) fully rewired from mock data to the live PawGuard backend (`https://pawguard-backend-mqri.onrender.com`, prefix `/api/v1`). Only Lost & Found was integrated — Rescue, Donation, Community, and Contact were left untouched (Rescue was already integrated).
**Decision (user-confirmed):** Authenticated listing with graceful states, mirroring the validated adoption/rescue integration pattern — anonymous visitors see a sign-in prompt; missing-permission users see a 403 explanation; report forms work for any authenticated user. No backend changes were requested; every request/response follows the OpenAPI contract.

---

## 1. Backend findings (verified against live API)

- Lost & Found endpoints are **auth- and RBAC-gated**:
  - `GET /api/v1/lost-found/lost` and `GET /api/v1/lost-found/found` → `401 INVALID_SESSION` unauthenticated; `403 INSUFFICIENT_PERMISSIONS: Missing required permission: public:read` with a fresh registered-user token. All lost-found data sections gate on `public:read`.
  - `POST /api/v1/lost-found/lost` and `POST /api/v1/lost-found/found` → **success envelope with a created uuid** for any authenticated user. Invalid payloads → `422` with `details[]` field errors matching `src/lib/api/errors.ts` handling.
- **CRITICAL contract fact:** there is **no single-resource GET endpoint**. `/api/v1/lost-found/lost|found/{report_id}` only expose delete/matches. Detail pages therefore fetch both paginated lists and find the report by id **client-side**.
- `GET /lost-found/lost` / `GET /lost-found/found` query params: `search` (pet/breed/color/location), `status` (`ReportStatus`), `species` (`Species`), `page` (default 1), `page_size` (default 20, max 100), `sort_by` (default `created_at`), `sort_order` (`asc|desc`), plus optional auth header/cookie.
- Enums (verified from spec): `Species` = `dog|cat|bird|rabbit|other`; `ReportStatus` = `active|resolved|expired`.
- `LostReportResponse` fields: `id, user_id, species, pet_name, breed, color, microchip_id, location_address, latitude, longitude, lost_at, status, photo_url, created_at, user` (nullable `UserProfile`). `FoundReportResponse`: same shape with `breed_observed` / `color_observed` / `found_at`.
- `LostReportCreate` requires `pet_name`, `breed`, `color`, `location_address`, `lost_at` (ISO-8601); optional `species` (default `"dog"`), `microchip_id`, `latitude`, `longitude`, `photo_url`. `FoundReportCreate` requires `breed_observed`, `color_observed`, `location_address`, `found_at`; same optionals (no microchip).
- 422 validation envelope: `{ success:false, error:{ code: VALIDATION_FAILED, message, details:[{loc,msg,type}] } }` — already handled by `src/lib/api/errors.ts` (`getErrorMessage` / `getFieldErrors`).
- Live test reports created during verification (harmless seed data): lost `d04418ba-ac0a-4a0c-9de8-b408852e11b6`, found `688104db-a73d-443c-b417-7a4fc83f78b1`.

---

## 2. Files created / modified

### Modified
| File | Change |
|---|---|
| `src/lib/api/types.ts` | Added `UserProfile`, `Species`, `LostFoundReportStatus`, `LostReportCreate`, `LostReportResponse`, `FoundReportCreate`, `FoundReportResponse`, `LostFoundQueryParams` (extends `PaginationParams` + `SortParams` + `QueryParams` + `search`/`status`/`species`). |
| `src/lib/api/index.ts` | Re-exports the new report DTOs, `Species`, `LostFoundReportStatus`, `LostFoundQueryParams`, `UserProfile`. |
| `src/lib/api/constants.ts` | `API_ROUTES.lostFound` changed from the old `base/report/entry` shape to `{ lost: "/lost-found/lost", found: "/lost-found/found" }` (type inferred via `as const`). |
| `src/types/index.ts` | `LostFoundStatus` now mirrors the backend enum (`active|resolved|expired`); old `LostPetStatus`/`FoundPetStatus` types removed. `LostFoundCase` gained optional `photoUrl?: string \| null` for real backend images. Optional `addedDaysAgo`/`photosCount` added to `Pet` to unblock `tsc` (adoption pre-existing type gap). |
| `src/constants/lostFound.ts` | 4-step report steps, backend-aligned `lostFoundStatusOptions`, new `statusLabels` (`active→Active`, `resolved→Resolved`, `expired→Expired`); `getLostFoundStatusTone()` returns red/green/gray respectively. |
| `src/components/sections/lost-found/StatusBadge.tsx` | Rewired tones to the backend 3-value status enum. |
| `src/app/lost-found/success/page.tsx` | Accepts a backend uuid on `ref` (fallback `LST-000`) instead of the old `LST/FND-\d{3}` format. |
| `src/app/sitemap.ts` | Removed mock-driven lost/found detail URLs and the `@/data/lostFound` import (detail content is now auth-gated). |

### Created
| File | Purpose |
|---|---|
| `src/services/api/lost-found/index.ts` | Real service — `listLost`, `listFound`, `getReports`, `getReportById` (double list fetch + find-by-id returning `LostFoundCase \| null`), `getRelatedCases`, `reportLostPet`, `reportFoundPet`. |
| `src/services/api/lost-found/mapper.ts` | `lostReportToCase` / `foundReportToCase` — deterministic, mock-free DTO→`LostFoundCase` mapping (tone/emoji, `LST-`/`FND-` short-uuid case numbers, formatted dates/times, derived days-ago, fallback timeline, graceful string fields, `photoUrl`). |

### Rewritten
| File | Purpose |
|---|---|
| `src/components/sections/lost-found/PetList.tsx` | Client listing with react-query, 401 sign-in prompt + 403 permission notice, debounced search (400ms), **backend-only** `species` + `status` filters, grid/list toggle, server-side pagination, `EmptyState`/`ErrorState`/`PetCardSkeleton`. |
| `src/components/sections/lost-found/LatestPets.tsx` | react-query + auth/permission gating for the home landing section. |
| `src/components/sections/lost-found/SuccessStories.tsx` | react-query fetching resolved lost + found lists (page_size 3) via `Promise.all`. |
| `src/components/sections/lost-found/PetDetailView.tsx` | Client auth-gated detail view — banner/gallery/info/timeline/location/contact/share, related cases, list-find-by-id, not-found custom card with a Browse link. |
| `src/app/lost-found/[id]/page.tsx` | Server shell rendering `PetDetailView` (static metadata, no build-time API fetch, no `generateStaticParams`; route now dynamic). |
| `src/components/sections/lost-found/ReportLostForm.tsx` | 4-step stepper mapping to `LostReportCreate`, `useApiMutation` + `getErrorMessage`/`getFieldErrors` for 422s, `AuthLoading` + sign-in prompt, routes to `?kind=lost&ref=<uuid>`. |
| `src/components/sections/lost-found/ReportFoundForm.tsx` | Same, mapping to `FoundReportCreate`. |
| `src/components/sections/lost-found/LostFoundImage.tsx` | Client image component rendering `<img src>` when `photoUrl` is present, gradient+emoji fallback on `onError`. |

### Deleted
| File | Reason |
|---|---|
| `src/services/api/lostFound.ts` | Mock service shadowing the `lost-found/` directory index; all consumers rewired to the real service. |
| `src/data/lostFound.ts` | Mock data; no UI path uses it anymore. |

---

## 3. Endpoints used
| Endpoint | Used by |
|---|---|
| `GET /api/v1/lost-found/lost` | `listLost` (listing + search/status/species filters + pagination) |
| `GET /api/v1/lost-found/found` | `listFound` (listing + search/status/species filters + pagination) |
| `GET /api/v1/lost-found/lost` + `/found` | `getReportById` (detail page — find by id across both lists) |
| `GET /api/v1/lost-found/lost` / `/found` (page 1) | `getRelatedCases` (related cases) |
| `POST /api/v1/lost-found/lost` | `reportLostPet` (report-lost form) |
| `POST /api/v1/lost-found/found` | `reportFoundPet` (report-found form) |

---

## 4. Data flow / service layer

- `src/services/api/lost-found/index.ts` sits behind a default-exported service object consumed via `useApiQuery` / `useApiMutation`.
- Paginated listing uses `apiGetPage` (unwraps `PaginatedResponse[LostReportResponse]` / `PaginatedResponse[FoundReportResponse]` whose `data` is a bare array).
- Detail resolution: because no single-GET endpoint exists, `getReportById` fetches both lists (page_size 100, sorted by `created_at` desc) and returns the first id match as a `LostFoundCase`, or `null` for not-found.
- All DTO→display conversion is deterministic in `mapper.ts`; **no mock data is reachable from any UI path**.
- Success redirects carry the backend-created uuid as `?ref=`; the success page renders it (fallback `LST-000`).

---

## 5. Features checklist
- [x] Lost and Found listings render live backend reports with debounced search, backend `species` + `status` filters, and server-side pagination.
- [x] Anonymous visitors → sign-in prompt with `?next=` round-trip (401 gating).
- [x] Missing-permission users → 403 explanation (not a crash).
- [x] Detail page is client-rendered, auth-gated, shows banner/gallery/info/timeline/location/contact/share/related cases, and a graceful not-found card.
- [x] Report-lost / report-found forms submit the exact backend create schemas and route to success using the returned uuid.
- [x] Real `photo_url` images render with a graceful fallback when missing/errored.
- [x] Backend status enum (`active|resolved|expired`) reflected in filters, badges, and success stories.
- [x] Home landing sections (`LatestPets`, `SuccessStories`) wired to the live API with auth-aware states.

---

## 6. Errors / edge cases handled
- `INVALID_SESSION` (401) → `useAuth().status` gates rendering (sign-in prompt).
- `INSUFFICIENT_PERMISSIONS` (403, `public:read`) → `isForbidden` → permission notice.
- 422 validation on report → `getFieldErrors` surfaces the backend's per-field messages (`details[]`).
- `NOT_FOUND`/network on detail/list → `ErrorState` with retry.
- Report id not present in either list → dedicated not-found card with a Browse link (instead of `ErrorState`, which only supports message/onRetry/className).
- Remote `photo_url` failures → gradient + emoji fallback via `onError`.
- Backend ISO date-time strings vs. UI date-only parsing → robust `new Date(...)` parsing with graceful fallbacks.
- Backend uses `breed_observed`/`color_observed`/`found_at` for found reports → mapped onto the shared display shape with the correct labels per kind.
- SSR-safe: all data components are client components; no `window` access during render.

---

## 7. Auth & permission model
- Data reads require `public:read`; report submission requires any authenticated session.
- All fetch hooks are `enabled` only when `status === "authenticated"`, avoiding wasted 401 round-trips.
- Anonymous and forbidden states are rendered inline (sign-in / permission notices), consistent with the rescue and adoption modules.
- `API_ROUTES.lostFound` matches the backend path prefix `/api/v1/lost-found/...`.

---

## 8. Filter parity with backend (what was dropped)
- The backend supports only `search`, `status`, `species`, `page`, `page_size`, `sort_by`, `sort_order`.
- Invented mock filters (`gender`, `size`, `condition`) were **removed** from `PetList`; the reused `selectClass` dropdown styling drives the two real filters (`species`, `status`).
- `page_size` is capped at 100 server-side; list calls use page_size 20 (PAGE_SIZE) for the UI, 100 only for detail lookup.

---

## 9. Removed mock surface
- `src/services/api/lostFound.ts` — deleted.
- `src/data/lostFound.ts` — deleted.
- `src/app/sitemap.ts` no longer imports `@/data/lostFound` nor emits per-report lost/found detail URLs.
- Old `LostPetReportData` / `FoundPetReportData` / `LostFoundSubmissionResult` display types remain declared in `src/types/index.ts` but are no longer referenced by any UI path.

---

## 10. UI component inventory (lost-found)
- Listing: `PetList` (+ `PetListHero` unchanged), `PetCard`, `PetCardSkeleton`, `PetListHero`.
- Detail: `PetDetailView`, `PetDetailBanner`, `PetGallery`, `PetContactCard`, `StatusBadge`, `LostFoundImage`.
- Home: `LatestPets`, `SuccessStories`.
- Forms: `ReportLostForm`, `ReportFoundForm` (4-step steppers).
- All use `Container`, shared `EmptyState`/`ErrorState`/`Pagination`, and `src/constants/lostFound.ts`.

---

## 11. Known limitations
- No single-resource GET endpoint → `getReportById` searches the first 100 of each list; a report deeper than that cannot be resolved from its URL (contract limitation, no backend change made).
- `photo_url` is a plain `<img>` (ESLint `@next/next/no-img-element` warning accepted) because the backend host is not in `next.config.ts` `remotePatterns`.
- `user` on a report may be `null`; contact details fall back to "Not provided".
- `photosCount`/`addedDaysAgo` are optional derived display fields (`Pet` interface) — no mock photo counts are fabricated in the UI path.

---

## 12. Verification results
- `npx tsc --noEmit` — **passes** (0 errors).
- `npx eslint src/` — **passes** (1 documented warning: `no-img-element` in `LostFoundImage.tsx`).
- `npx next build` — **passes**; `/lost-found/[id]`, `/lost-found/lost`, `/lost-found/found`, `/lost-found/success` are dynamic (ƒ); `/lost-found`, `/lost-found/report-lost`, `/lost-found/report-found` static (○).
- BOM / mojibake scan across all 22 modified/created files — **clean** (no files written via PowerShell `Set-Content -Encoding UTF8`).

---

## 13. Git status
- Lost & Found files are part of the broader in-progress module work; nothing committed (commit only on explicit request).
- Deleted: `src/services/api/lostFound.ts`, `src/data/lostFound.ts`.

---

## 14. Module status
- **Lost & Found: COMPLETE** (live backend, auth-aware, graceful 401/403 states, real report submission for lost and found, backend status/species filters, real photo URLs).
- Remaining modules: Donate, Community, Contact (still static/mock) — out of scope for this task.

---

## 15. Pattern reuse notes (for the next integration)
- The rescue module (`src/services/api/rescue/`, `RescueDetailView`, `ReportRescueForm`) is the canonical template this integration mirrors.
- `src/lib/api/errors.ts` already handles the backend's 401/403/422 envelopes — no error-layer changes were needed.
- Deterministic DTO→display mappers keep `tsc` happy and the UI mock-free; keep that pattern for Donation.
- Backend filter/sort semantics should always be re-verified against the OpenAPI spec before building UI filters (Lost & Found dropped 3 invented filters).

---

## 16. Next steps / handoff
- Run `npm run dev` and click through `/lost-found`, `/lost-found/lost`, `/lost-found/found`, a detail page, and both report forms with a signed-in, `public:read`-granted account to confirm end-to-end flow.
- Clean up the two live test reports if desired (they are harmless seed data on the shared environment).
- Donation module is the next integration candidate, following the same pattern (spec-verify, live-verify auth/RBAC, deterministic mapper, auth-gated listing + public/payment flows as the contract dictates).

Ready for Donation Integration.
