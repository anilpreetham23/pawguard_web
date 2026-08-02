# Adoption Module — Live Backend Integration Report

**Date:** 2026-08-01
**Scope:** Adoption module (`/adoption`) fully rewired from mock data to the live PawGuard backend (`https://pawguard-backend-mqri.onrender.com`, prefix `/api/v1`).
**Decision (user-confirmed):** Authenticated listing with graceful states — anonymous visitors see a sign-in prompt; missing-permission users see a 403 explanation. No backend changes were requested.

---

## 1. Backend findings (verified against live API)

- Adoption endpoints are documented as public but are actually **auth- and RBAC-gated**:
  - `GET /api/v1/dogs` and `GET /api/v1/dogs/{id}` → `401 INVALID_SESSION` unauthenticated; `403 INSUFFICIENT_PERMISSIONS: Missing required permission: public:read` with a fresh user token.
  - `GET /api/v1/adoptions` → `403 … adoption:read`.
  - `GET /api/v1/shelter/facilities` → `403 … shelter:read`.
  - `POST /api/v1/adoptions` passes auth with a basic user token (returns `404 Dog profile not found` for a bogus UUID — auth check passed).
  - Registered users get **no roles/permissions** (roles only assignable via admin-gated endpoints).
  - Portal endpoints (`/portal/blog`, `/portal/success-stories`) are genuinely public.
- **Contract gaps vs. mock UI:** `DogProfileResponse` exposes only `id, registration_number, rescue_case_id, microchip_id, name, breed, gender, is_spayed_neutered, estimated_age, weight, color, temperament, status, shelter_facility_id, kennel_id, is_adoptable, is_quarantine_passed, created_at, updated_at`. No photos, description, vaccination/health status, personality traits, special needs, medical history, shelter contact, or location.
- `GET /dogs` query params: `search`, `status`, `is_adoptable`, `breed`, `gender`, `temperament`, `page`, `page_size` (≤100, default 20), `sort_by` (default `created_at`), `sort_order`. **No age/size/category/location filters exist.**
- Enums: `DogStatus` = `rescued|clinic|shelter|fostered|adopted`; `AdoptionStatus` = `submitted|vetting|home_check|approved|rejected|completed`.
- `AdoptionApplicationCreate` = `{dog_id (required), residential_status (3–32 chars, required), has_landlord_approval?, has_yard_fence?, household_members_count?, existing_pets_medical_details?, pet_care_experience?}`.
- Error envelope: `{success:false, error:{code, message, details}}` — already handled by `src/lib/api/errors.ts`.
- `GET /adoptions/my-applications` does not exist as a route.

---

## 2. Files created / modified

### Modified
| File | Change |
|---|---|
| `src/lib/api/types.ts` | Added `DogStatus`, `DogProfileResponse`, `DogQueryParams` (now extends `QueryParams`), `AdoptionStatus`, `AdoptionApplicationCreate`, `AdoptionApplicationResponse`. |
| `src/lib/api/index.ts` | Re-exports the new DTO types. |
| `src/lib/api/hooks/use-api-query.ts` | Added `TSelected` generic so `select` can map DTO → display type (was restricted to same type). |
| `src/types/index.ts` | `PetFilters` rewritten to backend fields `{search, breed, gender, temperament, availability}`; `SortOption` trimmed to `"recent" \| "name-asc" \| "name-desc"`; `AdoptionApplicationData` rewritten to the lean backend-backed schema (6 fields + agree); removed `AdoptionSubmissionResult`. |
| `src/constants/adoption.ts` | Removed `categoryOptions`/`ageOptions`/`sizeOptions` (backend has no such filters); added `residentialStatusOptions`; `applicationSteps` reduced to 3 (`Home & Household`, `Pet Experience`, `Review & Submit`); added missing type imports for label maps. |
| `src/services/api/adoption/index.ts` | Real service — `listDogs`, `getDog`, `getRelatedDogs`, `submitApplication`. |
| `src/services/api/adoption/mapper.ts` | `dogProfileToPet(dog)` maps lean DTO → rich display `Pet` deterministically (tone/emoji from name hash, size from weight, age group from `estimated_age`, vaccination/health from `is_quarantine_passed`, placeholder shelter, `addedDaysAgo` from `created_at`). No mock data. |
| `src/components/sections/adopt/FilterSidebar.tsx` | Rewritten props `{filters, breeds, temperaments, onChange, onReset}`; breed select, gender chips, temperament select, availability chips, reset. |
| `src/components/sections/adopt/SearchBar.tsx` | Placeholder → "Search by name, breed, or registration number...". |
| `src/components/sections/adopt/PetListing.tsx` | Full rewrite — react-query + auth-aware (sign-in prompt / permission notice / error with retry), server-side pagination, filter option derivation from API, mobile filter drawer. |
| `src/components/sections/adopt/PetDetailView.tsx` | **New** client component: auth-gated `getDog` via `useApiQuery` + mapper, sign-in prompt, 403 notice, error/retry, `getRelatedDogs` for "More Pets You May Love". |
| `src/app/adoption/[id]/page.tsx` | Server shell that renders `PetDetailView` (no `generateStaticParams`/metadata — data is auth-gated; route now dynamic). |
| `src/components/sections/adopt/ApplicationForm.tsx` | Rewritten: lean backend schema, auth gating (sign-in prompt when anonymous), pet resolution from API, `useApiMutation` submit → `/adoption/application/success?ref=<application id>`. |
| `src/app/adoption/application/page.tsx` | Removed mock `getPetById`; passes only `petId` to the form. |
| `src/app/adoption/application/success/page.tsx` | Accepts UUID application reference instead of `APP-\d{6}`. |
| `src/components/sections/adopt/ApplicationSuccess.tsx` | Displays shortened UUID reference ("Application Reference"). |
| `src/components/sections/adopt/PetInfo.tsx` | Hides "Contact Shelter" when the shelter has no email. |
| `src/components/sections/adopt/ShelterCard.tsx` | Hides empty address/phone/email rows and action buttons; adds fallback copy. |
| `src/components/sections/adopt/PetTraits.tsx` | Adds empty-state fallback. |
| `src/app/sitemap.ts` | Removed mock `pets`-based `/adoption/{id}` URLs (now backend-dynamic). |
| `src/services/api/pets.ts` | **Deleted** — unused mock service (only self-referencing; had stale `AdoptionSubmissionResult` import). |

### Notes
- `src/data/pets.ts` mock data file **kept** per plan (other modules may reference it; no adoption code imports it anymore).

---

## 3. Endpoints used
| Endpoint | Used by |
|---|---|
| `GET /api/v1/dogs` | `listDogs` (listing + filter options) |
| `GET /api/v1/dogs/{id}` | `getDog` (detail page, application pet banner) |
| `GET /api/v1/dogs` (breed filter) | `getRelatedDogs` (related pets) |
| `POST /api/v1/adoptions` | `submitApplication` (application form) |

---

## 4. Features checklist
- [x] Listing renders live dogs with search / breed / gender / temperament / availability filters + server-side pagination + sort.
- [x] Anonymous visitors → sign-in prompt with `?next=/adoption` round-trip.
- [x] Missing-permission users → 403 explanation (not a crash).
- [x] Detail page is client-rendered, auth-gated, shows gallery/traits/health/shelter/related pets.
- [x] Application form submits the lean backend schema and routes to a success page using the returned application id.
- [x] All display fields derived deterministically; no mock adoption data in the UI path.

---

## 5. Errors / edge cases handled
- `INVALID_SESSION` (401) → `useAuth().status` gates rendering (sign-in prompt).
- `INSUFFICIENT_PERMISSIONS` (403) → `isForbidden` → permission notice.
- `NOT_FOUND` on detail → `ErrorState` with retry; application without a pet → submit disabled.
- Empty breed/temperament option lists → derived from API, empty-safe.
- Empty shelter contact → hidden rows/buttons (no broken `mailto:`/`tel:`).
- SSR-safe: no `window` access during render (fixed in `PetDetailView`).

---

## 6. Verification results
- `npx tsc --noEmit` — **passes**.
- `npx eslint src/` — **passes** (0 errors, 0 warnings).
- `npx next build` — **passes**; 80 static pages; `/adoption/[id]`, `/adoption/application`, `/adoption/application/success` are now dynamic (ƒ).
- BOM / mojibake scan on all modified files — **clean**.

---

## 7. Git status
- Adoption module files are new/untracked (`?? src/app/adoption/`, `?? src/components/sections/`, etc.) as part of the broader in-progress module work; not committed (only commit on explicit request).
- Deleted: `src/services/api/pets.ts`.

---

## 8. Module status
- **Adoption: COMPLETE** (live backend, auth-aware, graceful 401/403 states).
- Other modules (rescue, lost-found, donate, community, contact) still use `notImplemented` mock services — out of scope for this task.
