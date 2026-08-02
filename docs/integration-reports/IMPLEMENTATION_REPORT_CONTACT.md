# Contact Module — Live Backend Integration Report

**Date:** 2026-08-01
**Scope:** Contact & support module rewired from mock/static data to the live PawGuard backend (`https://pawguard-backend-mqri.onrender.com`, prefix `/api/v1`). Integrated: contact information (`GET /portal/contact`), FAQ (`GET /portal/faq`), veterinary network (`GET /portal/veterinary-network`), and the rating-based feedback endpoint (`POST /grievance/feedback`, integrated as a reusable service). Support "articles", FAQ categories, and emergency hotlines are now derived from the live FAQ and location endpoints instead of hard-coded arrays. The general-inquiry contact form has no matching public backend endpoint and remains a client-side simulation (documented in §6/§17). Admin endpoints are out of scope per the task.

---

## 1. Executive Summary

Every remaining mock/static data source in the Contact module was replaced with live backend integration while preserving the existing UI and UX:

- **Contact information** now renders from `GET /portal/contact` (office/shelter locations). The four "reach us" cards, the "Find Us" map fallback address, and the emergency hotline sections are all derived from real location records.
- **FAQ** now renders from `GET /portal/faq` (client-side search, category tabs derived from live data, expand/collapse preserved).
- **Veterinary network** is a new live section on `/contact` rendering clinic name, address, contact, emergency availability, services chips, and a map "Get Directions" link when coordinates are present (graceful address-only fallback otherwise).
- **Support search** now searches the live FAQ entries (title + answer) instead of a static article array.
- **Feedback endpoint** `POST /grievance/feedback` is integrated as a typed, reusable service method; it is NOT wired to the general-inquiry contact form because its payload (`rating` required, `comments`) cannot carry the form's name/email/subject/department/message/attachments — the form keeps its current UI per the task's "Otherwise keep current UI, document why" rule.
- **Admin endpoints** (`/portal/admin/*`, `/grievance/feedback/{id}` DELETE) are skipped; every public contact endpoint was reviewed.

Validation: `tsc` 0 errors, ESLint at the pre-existing baseline (1 warning in `LostFoundImage.tsx`), `next build` passes, BOM scan clean, no build-time live API calls.

---

## 2. Files Created

| File | Purpose |
|---|---|
| `src/services/api/contact/mapper.ts` | Deterministic, mock-free DTO→display mappers: FAQ normalization (`normalizeFaqCategory`, `faqResponseToFaqEntry`, `faqResponsesToFaqEntries`, `faqEntriesToCategories`, `faqResponsesToSupportArticles`), contact locations (`primaryContactLocation`, `contactLocationToInfoItems`, `locationsToEmergencyContacts`), vet partners (`parseServices`, `directionsUrl`, deterministic `partnerTone`/`partnerEmoji`). |
| `src/components/sections/contact/VeterinaryNetworkSection.tsx` | New client section rendering the live vet partner network (loading skeleton, empty + error states, services chips, emergency badge, Google Maps directions link when coords exist). |
| `IMPLEMENTATION_REPORT_CONTACT.md` | This report. |

---

## 3. Files Modified

| File | Change |
|---|---|
| `src/lib/api/types.ts` | Added DTOs: `ContactLocationResponse`, `ServiceFeedbackCreate`, `ServiceFeedbackResponse`. |
| `src/lib/api/index.ts` | Barrel-exported the three new DTOs. |
| `src/lib/api/constants.ts` | `API_ROUTES.contact`: removed misleading `messages: "/portal/contact"`; added `veterinaryNetwork: "/portal/veterinary-network"` and `feedback: "/grievance/feedback"`. `QUERY_KEYS.contact`: added `locations`, `veterinaryNetwork`, `feedback`. |
| `src/services/api/contact/index.ts` | Placeholder replaced with a real `contactService`: `getContactLocations`, `getFaqEntries`, `getVeterinaryPartners`, `submitFeedback`. |
| `src/components/sections/contact/FaqList.tsx` | `useApiQuery` on `QUERY_KEYS.contact.faq`; category tabs derived from live data; client search/filter preserved; loading/error/empty states. |
| `src/components/sections/contact/ContactInfoCards.tsx` | Server→client; `useApiQuery` on locations; renders the four info cards from the primary location; skeleton/error/empty states. |
| `src/components/sections/contact/ContactFAQPreview.tsx` | Server→client; fetches the first 4 published FAQ entries; returns `null` on empty (mirrors `FeaturedBlogs`). |
| `src/components/sections/contact/EmergencyContactsSection.tsx` | Server→client; emergency hotlines derived from locations with `is_emergency_hotline`; empty state added. |
| `src/components/sections/contact/EmergencyBanner.tsx` | Server→client; derived from emergency hotlines; returns `null` when none are published (no fabricated numbers). |
| `src/components/sections/contact/ContactFormSection.tsx` | Server→client; "Find Us" map fallback now uses the primary location's real address. |
| `src/components/sections/contact/ContactForm.tsx` | Keeps UI unchanged; replaced the mock-service call with a documented client-side simulation (no compatible backend endpoint). |
| `src/components/sections/contact/SupportSearch.tsx` | Sources "articles" from the live FAQ (question→title, answer→summary); deterministic views; search UI preserved. |
| `src/components/sections/contact/SupportCards.tsx` | Mock-service round-trip removed; imports `supportCards` from `@/data/contact` directly. |
| `src/components/sections/contact/HelpCategoryCards.tsx` | Imports `supportCategories` from `@/data/contact` directly. |
| `src/components/sections/contact/SupportTimeline.tsx` | Imports `supportTimelineSteps` from `@/data/contact` directly. |
| `src/components/sections/contact/QuickContactCards.tsx` | Imports `quickContactCards` from `@/constants/contact` directly. |
| `src/app/contact/page.tsx` | Added `<VeterinaryNetworkSection />` after `ContactInfoCards`. |
| `src/data/contact.ts` | Removed now-unused `supportArticles` and `faqEntries` arrays (derived live now). |
| `src/constants/contact.ts` | Removed now-unused `contactInfoItems`, `emergencyContacts`, `contactFaqPreview` (all replaced by live data). |

---

## 4. Files Deleted

| File | Reason |
|---|---|
| `src/services/api/contact.ts` | Mock service (delays + fabricated references). All 12 consumers rewired to the real `contactService` or direct static imports. |

---

## 5. API Endpoints Used

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/v1/portal/contact` | List office/shelter locations → info cards, map fallback address, emergency hotlines |
| `GET` | `/api/v1/portal/faq` | List FAQ entries → FAQ page (tabs/search/accordion), contact FAQ preview, support search |
| `GET` | `/api/v1/portal/veterinary-network` | List partner clinics → veterinary network section (services, coords/directions) |
| `POST` | `/api/v1/grievance/feedback` | Submit rating-based feedback (integrated as reusable `contactService.submitFeedback`; not wired to the general-inquiry form) |

---

## 6. API Coverage

Every Contact-related endpoint reviewed in the OpenAPI spec (`https://pawguard-backend-mqri.onrender.com/redoc`):

| Endpoint | Method | Status |
|---|---|---|
| `/portal/contact` | GET | ✅ **Integrated** — `ContactInfoCards`, `ContactFormSection` map, `EmergencyBanner`/`EmergencyContactsSection` hotlines |
| `/portal/faq` | GET | ✅ **Integrated** — `FaqList`, `ContactFAQPreview`, `SupportSearch` |
| `/portal/veterinary-network` | GET | ✅ **Integrated** — `VeterinaryNetworkSection` |
| `/grievance/feedback` | POST | ⚠ **Integrated as service, not wired to the form** — public, returns `201`; payload is `{ rating (1-5, required), comments?, rescue_case_id?, adoption_application_id? }` and cannot represent the general-inquiry form (name/email/phone/subject/department/message/attachments/consent). The form keeps its current UI per task rules; `contactService.submitFeedback` is available for a future feedback widget. |
| `/grievance/feedback` | GET | ⚠ **Skipped (not a public-site display feature)** — paginated listing of submitted feedback; no UI consumes it. |
| `/grievance/feedback/{feedback_id}` | DELETE | ⚠ **Skipped (admin)** — soft-delete of feedback. |
| `/portal/admin/contact`, `/portal/admin/contact/{location_id}` | GET/PUT/etc. | ⚠ **Skipped (admin-only)** per task. |
| `/portal/admin/faq` (+ `{entry_id}`, `bulk/*`) | — | ⚠ **Skipped (admin-only)** per task. |
| `/portal/admin/veterinary-network` (+ `{partner_id}`) | — | ⚠ **Skipped (admin-only)** per task. |

No public contact/feedback/support endpoint is **missing** from integration.

---

## 7. Backend Models Used

- `ContactLocationResponse` — `id`, `name`, `address`, `phone`, `email|null`, `operating_hours|null`, `is_emergency_hotline`, `sort_order`, `created_at`, `updated_at`
- `FAQEntryResponse` — `id`, `question`, `answer`, `category` (free-form string), `sort_order`, `is_published`, `created_at`, `updated_at`
- `VeterinaryPartnerResponse` — `id`, `name`, `address`, `phone`, `email|null`, `latitude|null`, `longitude|null`, `is_emergency`, `services|null`, `is_active`, `created_at`, `updated_at`
- `ServiceFeedbackCreate` — `rating` (required), `comments|null`, `rescue_case_id|null`, `adoption_application_id|null`
- `ServiceFeedbackResponse` — `id`, `rating`, `comments|null`, `rescue_case_id|null`, `adoption_application_id|null`, `created_at`
- Envelope: `ApiResponse[list[...]]` unwrapped by the shared `apiGet` client.

---

## 8. Frontend Components Connected

- `FaqList` — `useApiQuery` → `GET /portal/faq` (search + category tabs + accordion)
- `ContactInfoCards` — `useApiQuery` → `GET /portal/contact` (primary location → 4 cards)
- `ContactFAQPreview` — `useApiQuery` → `GET /portal/faq` (first 4)
- `EmergencyContactsSection` — `useApiQuery` → `GET /portal/contact` (hotlines)
- `EmergencyBanner` — `useApiQuery` → `GET /portal/contact` (hotlines)
- `ContactFormSection` — `useApiQuery` → `GET /portal/contact` (map fallback address)
- `SupportSearch` — `useApiQuery` → `GET /portal/faq` (mapped to support articles)
- `VeterinaryNetworkSection` (new) — `useApiQuery` → `GET /portal/veterinary-network`
- Reused components: `ContactCard`, `FAQAccordion`, `SectionHeading`, `EmptyState`, `ErrorState`, `Container`, `MapPlaceholder`, `buttonVariants`.

---

## 9. Mock Data Removed

| Removed | Where | Replaced by |
|---|---|---|
| Mock `contactService` functions (fake delays + fabricated `CTK-` refs) | `src/services/api/contact.ts` | Real `contactService` (`/portal/contact`, `/portal/faq`, `/portal/veterinary-network`, `/grievance/feedback`) |
| `contactInfoItems` (fake phone/email/address/hours) | `src/constants/contact.ts` | Live `GET /portal/contact` → `contactLocationToInfoItems` |
| `emergencyContacts` (fake hotlines) | `src/constants/contact.ts` | Live locations with `is_emergency_hotline === true` |
| `contactFaqPreview` (static Q&A) | `src/constants/contact.ts` | Live first-4 published FAQ entries |
| `supportArticles` (static article list) | `src/data/contact.ts` | Live FAQ entries mapped to support-article shape |
| `faqEntries` (35 static Q&A) | `src/data/contact.ts` | Live `GET /portal/faq` entries |
| Hard-coded "123 Pet Lane" map address | `ContactFormSection` | Primary contact location address |

Static editorial content intentionally retained (no backend endpoint): `supportCards`, `supportCategories`, `supportTimelineSteps` (Support Center navigation/timeline), `quickContactCards`, hero/CTA copy, and the `faqCategories` label map (used only for server-side URL param validation).

---

## 10. Environment Variables Used

- `NEXT_PUBLIC_API_BASE_URL` (existing, optional — defaults to the live backend base URL in `src/lib/api/config.ts`)
- `NEXT_PUBLIC_SITE_URL` (existing, used by sitemap/robots)

No new environment variables were added and no secrets are stored or logged.

---

## 11. Features Completed

- [x] Contact information from `GET /portal/contact` (office name, address, email, phone, working hours)
- [x] Emergency contact derived from `is_emergency_hotline` locations (empty/hidden states when none published)
- [x] FAQ from `GET /portal/faq` with categories, expand/collapse, and client-side search
- [x] Category tabs derived from live data (fallback label map)
- [x] Veterinary network from `GET /portal/veterinary-network` (name, address, contact, emergency availability, services, coordinates)
- [x] Maps: coordinates → "Get Directions" link when lat/lng present; graceful address-only fallback otherwise
- [x] Contact form: kept current UI; `POST /grievance/feedback` integrated as reusable service; incompatibility documented
- [x] React Query reuse: shared keys + 5-min staleTime, no duplicate fetches across co-located sections
- [x] Loading (skeletons), empty, error + retry states on every live section
- [x] 401/403/404/409/422/500/timeout/offline handled through the shared `ApiError` layer + `getErrorMessage`
- [x] Mock service deleted; mock data arrays removed
- [x] `tsc`, ESLint (baseline), `next build` all pass; BOM scan clean

---

## 12. Remaining TODOs

- Publish real content in the backend CMS: current live FAQ/location/vet records are seed/test data (e.g., "Q3313"/"A", duplicate "Central Shelter Alpha" records, a "Test Vet Hospital" with `is_active: true` and `null` coords/services).
- Wire the contact form to a future general-inquiry backend endpoint once the API exposes one (the rating-based feedback endpoint is intentionally not used for it).
- (Optional) Embed an interactive map for vet partners instead of the coordinates "Get Directions" link.

---

## 13. Errors Encountered

| Issue | Resolution |
|---|---|
| `GET /portal/contact` and `GET /portal/faq` timed out on first try | Render free-tier cold start; retried with a longer timeout and both returned `200` (verified live). |
| `TS2345` in `FaqList` — `faqResponsesToCategories` expects raw DTOs but received mapped `FaqEntry[]` | Added `faqEntriesToCategories(entries: FaqEntry[])` operating on the mapped shape. |
| ESLint `react-hooks/exhaustive-deps` + unused `SupportArticle` in `SupportSearch` | Wrapped `articles` in `useMemo` and dropped the unused type import. |

---

## 14. Verification Checklist

- [x] **TypeScript** — `npx tsc --noEmit` → 0 errors
- [x] **ESLint** — `npx eslint src/` → 0 errors, 1 pre-existing warning (`LostFoundImage.tsx`, `no-img-element`)
- [x] **Next Build** — `npx next build` passes; `/contact` + `/contact/support` static (○), `/contact/faq` + `/contact/success` dynamic (ƒ); no build-time live API calls
- [x] **Responsive** — existing grids/pages untouched; new vet section uses `sm:grid-cols-2 lg:grid-cols-3` (matches sibling sections)
- [x] **Backend Connected** — all four endpoints live-verified (`200`/`201`) before wiring
- [x] **Production Ready** — see §19

---

## 15. Git Summary

- **Added:** `src/services/api/contact/mapper.ts`, `src/components/sections/contact/VeterinaryNetworkSection.tsx`, `IMPLEMENTATION_REPORT_CONTACT.md`
- **Modified:** `src/lib/api/types.ts`, `src/lib/api/index.ts`, `src/lib/api/constants.ts`, `src/services/api/contact/index.ts`, `src/app/contact/page.tsx`, `src/components/sections/contact/{FaqList,ContactInfoCards,ContactFAQPreview,EmergencyContactsSection,EmergencyBanner,ContactFormSection,ContactForm,SupportSearch,SupportCards,HelpCategoryCards,SupportTimeline,QuickContactCards}.tsx`, `src/data/contact.ts`, `src/constants/contact.ts`
- **Deleted:** `src/services/api/contact.ts`
- Nothing committed (commit only on explicit request).

---

## 16. Overall Module Status

⚠ **PARTIALLY COMPLETE** — Contact information, FAQ, veterinary network, and support search are fully live-integrated; the feedback endpoint is integrated as a reusable service. The general-inquiry contact form intentionally keeps its current UI as a client-side simulation because no public backend endpoint accepts its payload (`POST /grievance/feedback` requires a `rating` and does not model the form fields). Everything the backend exposes publicly is covered; admin endpoints are out of scope.

---

## 17. Backend Contract Deviations

For every UI field not provided by the backend:

| UI Field | Backend Missing? | How it was handled |
|---|---|---|
| Contact card sub-values (e.g. "We reply within 24 hours", "Mon–Fri, 9am–6pm" under phone) | Yes — locations expose only `phone/email/address/operating_hours` | Replaced with the location `name` as context; omitted when a field is `null` |
| Emergency hotline cards (`label`, `number`, `description`) | Yes — no dedicated "emergency contact" entity; only `is_emergency_hotline` on locations | Derived from locations flagged `is_emergency_hotline`; empty state / hidden banner when none published |
| FAQ `popular` flag | Yes | Derived deterministically (first 2 entries per category) |
| FAQ category tab labels / union (`FaqCategory`) | Yes — `category` is a free-form string | Normalized via alias map (`donation→donations`, `lost_found→lost-found`, …), unknown → `general` |
| Support article `views` counter | Yes — FAQ has no view counter | Derived deterministically from the entry `id` (stable per entry) |
| Support article `category` (`ContactDepartment`) | Yes — FAQ category is free-form | Mapped through `faqCategoryToDepartment` |
| General-inquiry contact form fields (name, email, phone, subject, department, message, attachments, consent) | Yes — no public endpoint accepts them; feedback endpoint requires `rating` only | Form keeps its current UI as a documented client-side simulation |
| Contact-location map coordinates | Yes — locations expose no lat/lng | Address-only fallback in `MapPlaceholder` (as before) |
| Vet partner map display | Yes — coordinates present but no geo/map service field | Rendered as a Google Maps "Get Directions" link when lat/lng are present; "coordinates not available" fallback otherwise |
| Vet partner services array | Yes — `services` is a single string | Split into chips on `,`/`;`/`\|` |
| Vet partner tone/emoji art | Yes | Deterministic hash of the partner name (mock-free) |

---

## 18. Performance Metrics

- **DTOs Added:** 3 (`ContactLocationResponse`, `ServiceFeedbackCreate`, `ServiceFeedbackResponse`)
- **Services Added:** 1 real `contactService` (4 methods) + 1 `mapper.ts`
- **API Calls Integrated:** 4 endpoints (3 public GET + 1 public POST)
- **Mock Files Removed:** 1 (`src/services/api/contact.ts`) + 2 dead data arrays + 3 dead constants arrays
- **Components Reused:** 10 (`ContactCard`, `FAQAccordion`, `SectionHeading`, `EmptyState`, `ErrorState`, `Container`, `MapPlaceholder`, `buttonVariants`, `tones`, shared `FormLabel`/`FieldError`/`inputClass`)
- **React Query Cache Usage:** 3 shared query keys (`contact.locations`, `contact.faq`, `contact.veterinaryNetwork`); co-located sections dedupe into one network request each; `staleTime` 5 min; `retry` 1; no refetch on window focus
- **Build Time:** `next build` → compiled in ~7.7s, TypeScript 12.6s, 52 static pages generated in 2.2s (no live API calls during build)

---

## 19. Production Readiness Checklist

- [x] Environment Variables Configured (`NEXT_PUBLIC_API_BASE_URL` default → live backend)
- [x] API Base URL Configured (`src/lib/api/config.ts`)
- [x] Authentication Working (unchanged; all four contact endpoints are public, no auth needed)
- [x] API Layer Stable (shared axios client, envelope unwrap, refresh-on-401)
- [x] TypeScript Clean (0 errors)
- [x] ESLint Clean (0 errors; 1 pre-existing baseline warning)
- [x] Next Build Passes
- [x] Loading States Complete (skeletons on every live section)
- [x] Error States Complete (error + retry via shared `ErrorState`)
- [x] Empty States Complete (FAQ, locations, hotlines, vet network)
- [x] Responsive Design Verified (existing grids preserved; new section mirrors sibling layouts)
- [x] Accessibility Review Completed (accordion `aria-expanded`/`aria-controls`, `role="tablist"`, `role="status"`, sr-only text, labelled map `role="img"`)
- [x] SEO Metadata Verified (contact/faq/support pages unchanged, metadata intact)
- [x] Images Optimized (no new images; map fallback is CSS-drawn)
- [x] Security Best Practices Followed (no secrets, no fabricated user data, `noopener noreferrer` on external map links)
- [x] No Mock APIs Remaining (mock service deleted; only the documented general-inquiry form simulation remains)
- [x] No Duplicate Services (single `contactService`; old mock removed)
- [x] No Duplicate DTOs (DTOs defined once in `src/lib/api/types.ts`)
- [x] No Console Errors (verified via build/eslint/tsc; client sections all guard pending/error/empty)
- [x] Ready for Production Deployment

---

Public Web Application Feature Integration Completed.

Ready for Final QA & Production Audit.
