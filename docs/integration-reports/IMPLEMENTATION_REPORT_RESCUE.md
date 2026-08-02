# Rescue Module — Live Backend Integration Report

**Date:** 2026-08-01
**Scope:** Rescue module (`/rescue`) fully rewired from mock data to the live PawGuard backend (`https://pawguard-backend-mqri.onrender.com`, prefix `/api/v1`). Only rescue was integrated — Lost & Found, Donation, Community, and Contact were left untouched.
**Decision (user-confirmed):** Authenticated listing with graceful states — anonymous visitors see a sign-in prompt; missing-permission users see a 403 explanation; the report form works for any authenticated user. No backend changes were requested.

---

## 1. Backend findings (verified against live API)

- Rescue endpoints are **auth- and RBAC-gated**:
  - `GET /api/v1/rescue` and `GET /api/v1/rescue/{id}` → `401 INVALID_SESSION` unauthenticated; `403 INSUFFICIENT_PERMISSIONS: Missing required permission: rescue:read` with a fresh registered-user token.
  - `POST /api/v1/rescue/report` → **`201` with any authenticated user** (live: returned `ticket_number: "RES-20260801-9385"`, `status: "reported"`). Report submission is feasible for basic accounts; viewing requires `rescue:read`.
  - `GET /api/v1/portal/success-stories` → genuinely public (`200 { success, data: [], message }`; empty on the live environment).
- `GET /rescue` query params: `search` (ticket number, reporter name, phone, or location), `status` (`RescueStatus`), `page`, `page_size` (≤100, default 20), `sort_by` (default `created_at`), `sort_order` (`asc|desc`).
- Enums: `RescueStatus` = `reported|verified|dispatched|located|rescued|admitted|rejected`.
- `RescueRequestResponse` exposes `id, ticket_number, reporter_name, reporter_phone, reporter_alternate_phone, reporter_email, is_anonymous, location_address, location_landmark, latitude, longitude, animal_count, physical_condition, behavioral_indicators, status, rejection_rationale, created_at, updated_at, dispatch, reports`.
- `RescueRequestCreate` requires `reporter_name`, `reporter_phone`, `location_address`, `physical_condition`; optional `reporter_alternate_phone`, `reporter_email`, `is_anonymous`, `location_landmark`, `latitude`, `longitude`, `animal_count`, `behavioral_indicators`.
- **Contract gaps vs. mock UI:** no `title`, `animal_type`, `breed`, `priority`, per-case `photos`, timeline/updates arrays, responder identity, or shelter on the response. Photos exist only on `RescueReportCreate`/`RescueReportResponse` (agent-side, no public upload path for reporters). Dispatch details (`RescueDispatchResponse`) carry `dispatched_at / located_at / rescued_at / admitted_at / failed_at`, `vehicle_id`, `equipment_details`, `notes`.
- 422 validation envelope: `{ success:false, error:{ code: VALIDATION_FAILED, message, details:[{loc,msg,type}] } }` — already handled by `src/lib/api/errors.ts`.

---

## 2. Files created / modified

### Modified
| File | Change |
|---|---|
| `src/lib/api/types.ts` | Added `RescueStatus`, `RescueRequestCreate`, `RescueRequestResponse`, `RescueDispatchResponse`, `RescueReportResponse`, `RescueQueryParams` (extends `QueryParams`), `SuccessStoryResponse`. |
| `src/lib/api/index.ts` | Re-exports the new DTO types. |
| `src/lib/api/constants.ts` | `API_ROUTES.rescue.report` corrected to `/rescue/report` (was `/rescue` — would have hit the list route). |
| `src/types/index.ts` | `RescueStatus` rewritten to the backend 7-value enum (`reported…rejected`). |
| `src/constants/rescue.ts` | Added `RESCUE_PAGE_SIZE`; `rescueStatusOptions`/`statusLabels` rewritten to backend statuses. |
| `src/components/sections/rescue/CaseStatusBadge.tsx` | `getStatusBadgeTone` covers all 7 backend statuses (rejected → red, rescued/admitted → green, located → amber, dispatched → blue). |
| `src/components/sections/rescue/CaseStatusPanel.tsx` | Stage copy updated for the backend lifecycle (verified, located, admitted, rejected). |
| `src/components/sections/rescue/CaseTimeline.tsx` | Robust date parsing for backend ISO date-time strings. |
| `src/components/sections/rescue/CaseUpdates.tsx` | Robust date parsing for backend ISO date-time strings. |
| `src/components/sections/rescue/SuccessStoryCard.tsx` | Robust date parsing + empty volunteer-list fallback. |
| `src/app/rescue/success/page.tsx` | Accepts backend ticket numbers (`RES-20260801-9385`) instead of only `RSC-###`. |
| `src/app/sitemap.ts` | Removed mock-driven `/rescue/{id}` URLs (detail content is now auth-gated). |
| `src/data/rescue.ts` | Mock `RescueCase` status literals updated to backend enum values (file kept — `rescueCenters` still powers the static "Nearby Rescue Centers" section). |

### Created
| File | Purpose |
|---|---|
| `src/services/api/rescue/index.ts` | Real service — `listCases`, `getCase`, `getRelatedCases`, `reportCase`, `getSuccessStories`. |
| `src/services/api/rescue/mapper.ts` | `rescueRequestToCase(req)` + `successStoryToStory(story)` — deterministic, mock-free mapping of the lean DTOs onto the rich display types. |
| `src/components/sections/rescue/RescueDetailView.tsx` | Client auth-gated detail view (sign-in prompt / 403 notice / error+retry / related cases), mirroring `PetDetailView`. |

### Rewritten
| File | Purpose |
|---|---|
| `src/components/sections/rescue/LatestRescueCases.tsx` | react-query + auth-aware listing with debounced search, backend `status` filter, and server-side pagination. |
| `src/components/sections/rescue/SuccessStories.tsx` | react-query against the public portal endpoint with an empty state. |
| `src/components/sections/rescue/NearbyRescueCenters.tsx` | Static content sourced directly from `@/data/rescue` (no backend endpoint exists). |
| `src/app/rescue/[id]/page.tsx` | Server shell that renders `RescueDetailView` (no `generateStaticParams`/metadata — data is auth-gated; route now dynamic). |
| `src/components/sections/rescue/ReportRescueForm.tsx` | Auth gating (sign-in prompt), `useApiMutation`, backend `RescueRequestCreate` payload mapping, 422 field-error surfacing, photos made optional (backend has no reporter upload path). |

### Deleted
| File | Reason |
|---|---|
| `src/services/api/rescue.ts` | Mock service shadowing the `rescue/` directory index; all consumers rewired to `rescueService`. |

### Notes
- `src/data/rescue.ts` **kept** — `rescueCenters` still feeds the static rescue-center section; the mock `RescueCase`/`SuccessStory` entries are no longer used by any UI path.

---

## 3. Endpoints used
| Endpoint | Used by |
|---|---|
| `GET /api/v1/rescue` | `listCases` (listing + status/search filters + pagination) |
| `GET /api/v1/rescue/{id}` | `getCase` (detail page) |
| `GET /api/v1/rescue` (latest, page 1) | `getRelatedCases` (related cases) |
| `POST /api/v1/rescue/report` | `reportCase` (report form) |
| `GET /api/v1/portal/success-stories` | `getSuccessStories` (public success stories) |

---

## 4. Features checklist
- [x] Listing renders live rescue requests with search (ticket/reporter/phone/location), backend `status` filter, and server-side pagination.
- [x] Anonymous visitors → sign-in prompt with `?next=/rescue` round-trip.
- [x] Missing-permission users → 403 explanation (not a crash).
- [x] Detail page is client-rendered, auth-gated, and shows banner/status/timeline/info/location/reporter/updates/share/related cases.
- [x] Report form submits the backend `RescueRequestCreate` schema and routes to a success page using the returned `ticket_number`.
- [x] Success stories render from the public portal endpoint (empty state when none published).
- [x] All display fields derived deterministically; no mock rescue case data in the UI path.

---

## 5. Errors / edge cases handled
- `INVALID_SESSION` (401) → `useAuth().status` gates rendering (sign-in prompt).
- `INSUFFICIENT_PERMISSIONS` (403) → `isForbidden` → permission notice.
- 422 validation on report → `getErrorMessage` surfaces the backend's first field error instead of a generic message.
- `NOT_FOUND`/network on detail → `ErrorState` with retry.
- Backend has no `priority`/`animal_type`/`breed`/photos → mapper derives a display priority and condition from the free-text `physical_condition`/`behavioral_indicators`, falls back to `"other"`/`"Unknown"` for animal type/breed, and hides volunteer/shelter cards (no real data in the contract).
- Backend ISO date-time strings vs. the UI's date-only parsing → components now parse both formats.
- Report photos: backend accepts none from reporters → uploader kept as a local preview and made optional (the previous hard requirement was removed).
- SSR-safe: detail and listing are client components; no `window` access during render.

---

## 6. Verification results
- `npx tsc --noEmit` — **passes**.
- `npx eslint src/` — **passes** (0 errors, 0 warnings).
- `npx next build` — **passes**; 71 static pages; `/rescue/[id]`, `/rescue/report`, `/rescue/success` are now dynamic (ƒ).
- BOM / mojibake scan on all 21 modified/created files — **clean**.

---

## 7. Git status
- Rescue module files are new/untracked (`?? src/app/rescue/`, `?? src/components/sections/rescue/`, `?? src/services/api/rescue/`, …) as part of the broader in-progress module work; not committed (only commit on explicit request).
- Deleted: `src/services/api/rescue.ts` (mock service).

---

## 8. Module status
- **Rescue: COMPLETE** (live backend, auth-aware, graceful 401/403 states, real report submission, public success stories).
- Other modules (lost-found, donate, community, contact) still use `notImplemented` mock services — out of scope for this task.

---

Ready for the next integration module.
