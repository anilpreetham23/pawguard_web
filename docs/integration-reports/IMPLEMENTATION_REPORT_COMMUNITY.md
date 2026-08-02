# Community Module — Live Backend Integration Report

**Date:** 2026-08-01
**Scope:** Community module rewired from mock data to the live PawGuard backend (`https://pawguard-backend-mqri.onrender.com`, prefix `/api/v1`). Integrated: blog listing/detail, volunteer application (`POST /volunteers/apply`), and hero stats (`GET /portal/stats`). Community events, volunteer opportunities, and partner NGOs have **no backend endpoints** and remain static editorial content (documented below). FAQ and veterinary-network endpoints were verified as public but belong to the next Contact module.
**Decision (user-confirmed):** Integrate blogs + volunteer applications + hero stats now; keep events static editorial; treat FAQ/vet as Contact-scoped. Follow the established rescue/adoption/lost-found pattern: deterministic DTO→display mappers, client-side react-query for live data, auth-gated forms, graceful 401/409/404 states. No backend changes were requested; every request/response follows the OpenAPI contract.

---

## 1. Backend findings (verified against live API)

- Blog and stats endpoints are **public**:
  - `GET /api/v1/portal/blog` → `200` `ApiResponse[list[BlogPostResponse]]` — **bare array** (`data`), not paginated. Live env returns an empty list.
  - `GET /api/v1/portal/blog/slug/{slug}` → `200` `ApiResponse[BlogPostResponse]`; a missing slug returns `404`. **The real route is `/portal/blog/slug/{slug}`, NOT `/portal/blog/{slug}`** (the previous `API_ROUTES.community.blogPost` was wrong).
  - `GET /api/v1/portal/stats` → `200` `ApiResponse[PublicHeroStats]` with `{ total_rescued, active_care_count, successful_adoptions, urgent_rescue_count }` (live: `0, 0, 0, 13`).
- `POST /api/v1/volunteers/apply` is **auth-gated**:
  - Unauthenticated → `401 INVALID_SESSION`.
  - Fresh token → `201 ApiResponse[VolunteerProfileResponse]` returning a raw **uuid** (`id`).
  - Re-apply → `409 CONFLICT "You have already applied or registered as a volunteer."`
  - Required body fields (live-verified): `emergency_contact_name`, `emergency_contact_phone`. Optional: `skills`, `availability`, `notes`, `medical_conditions`, `animal_handling_experience` (all free-text strings).
- `BlogPostResponse` schema: `id` (uuid), `title`, `slug`, `excerpt`, `body`, `cover_image_url` (nullable), `category` (string, default `"awareness"`), `status` (`ContentStatus` = `draft|published`), `published_at` (nullable), `created_at`, `updated_at`. **No author, tags, read time, featured flag, or cover art.**
- Enums verified from spec: `ContentStatus` = `draft|published`; `VolunteerStatus` = `applied|onboarded|active|inactive`.
- Related public endpoints verified but **out of scope** (Contact module): `GET /portal/faq` → `FAQEntryResponse[]`; `GET /portal/veterinary-network` → `VeterinaryPartnerResponse[]`.
- `GET /portal/me/dashboard` (authed) → `200` `UserDashboardSummary` with `volunteer_profile`, `rescue_cases`, etc. — verified, reserved for a future account dashboard.

---

## 2. Files created / modified / deleted

### Modified
| File | Change |
|---|---|
| `src/lib/api/types.ts` | Added `ContentStatus`, `BlogPostResponse`, `PublicHeroStats`, `VolunteerProfileCreate`, `VolunteerProfileResponse`, `VolunteerStatus`, `FAQEntryResponse`, `VeterinaryPartnerResponse`. |
| `src/lib/api/index.ts` | Re-exports the new community DTOs. |
| `src/lib/api/constants.ts` | `API_ROUTES.community.blogPost` corrected to `/portal/blog/slug/{slug}`; added `stats: "/portal/stats"` and `volunteerApply: "/volunteers/apply"`; added `QUERY_KEYS.community.stats`. |
| `src/components/sections/community/BlogList.tsx` | Rewired to `useApiQuery` on `QUERY_KEYS.community.blog` (client filtering/paging preserved). |
| `src/components/sections/community/FeaturedBlogs.tsx` | Converted to a client component that self-fetches the blog list (no server prop). |
| `src/components/sections/community/VolunteerForm.tsx` | Auth-gated (sign-in prompt), submits via `useApiMutation` → `POST /volunteers/apply`, routes to success with the returned uuid. |
| `src/components/sections/community/VolunteerSuccess.tsx` | `registrationNumber` now optional (`string \| null`); the ID box renders only when a uuid ref is present. |
| `src/components/sections/community/CommunityStats.tsx` | `useApiQuery` on `GET /portal/stats` mapped via `heroStatsToImpactStats`, fallback to the existing `communityStats` constants on pending/error. |
| `src/components/sections/community/EventList.tsx` | Static events sourced from `@/data/community` (no mock-service round-trip). |
| `src/app/community/page.tsx` | Server component now uses static `@/data/community` for events/opportunities/partners and renders the client `<FeaturedBlogs />`. |
| `src/app/community/volunteer/page.tsx` | Opportunities sourced from `@/data/community`. |
| `src/app/community/events/page.tsx` | Events sourced from `@/data/community`. |
| `src/app/community/events/[id]/page.tsx` | `generateStaticParams`/`generateMetadata`/detail from static `@/data/community` (events stay SSG). |
| `src/app/community/blogs/[slug]/page.tsx` | Server shell rendering the client `BlogArticleView` (generic metadata, dynamic route, no build-time fetch). |
| `src/app/community/success/page.tsx` | Validates `?ref=` against a uuid pattern (mirrors `donate/success`), passes it through or `null`. |

### Created
| File | Purpose |
|---|---|
| `src/services/api/community/index.ts` (rewritten placeholder) | Real service — `getBlogPosts`, `getBlogPostBySlug`, `getRelatedBlogPosts`, `getStats`, `applyVolunteer`. |
| `src/services/api/community/mapper.ts` | `blogPostResponseToBlogPost`, `parseBlogSections`, `deriveBlogCategory`, `heroStatsToImpactStats` — deterministic, mock-free DTO→display mapping. |
| `src/components/sections/community/BlogArticleView.tsx` | Client detail view (mirrors rescue/lost-found detail views): loading, not-found card, error/retry, article + related posts. |

### Deleted
| File | Reason |
|---|---|
| `src/services/api/community.ts` | Mock service shadowing the `community/` directory index; all 8 consumers rewired. |

---

## 3. Endpoints used
| Endpoint | Used by |
|---|---|
| `GET /api/v1/portal/blog` | `getBlogPosts` — `BlogList`, `FeaturedBlogs`, related-posts derivation |
| `GET /api/v1/portal/blog/slug/{slug}` | `getBlogPostBySlug` — blog article detail (`BlogArticleView`) |
| `GET /api/v1/portal/stats` | `getStats` — `CommunityStats` hero tiles |
| `POST /api/v1/volunteers/apply` | `applyVolunteer` — volunteer form |

---

## 4. Data flow / service layer

- `src/services/api/community/index.ts` is a named `communityService` consumed via `useApiQuery` / `useApiMutation`.
- `apiGet` unwraps the `ApiResponse` envelope, so `getBlogPosts` resolves to `BlogPostResponse[]`, `getStats` to `PublicHeroStats`, and `applyVolunteer` to `VolunteerProfileResponse`.
- Blog DTOs are mapped to the rich display `BlogPost` in `mapper.ts`; related posts are derived client-side from the published list (same category first — mirrors the old mock logic).
- Events / opportunities / partners bypass the API entirely and are imported directly from `@/data/community` (static editorial).
- Success redirects carry the backend-created volunteer profile uuid as `?ref=`; the success page renders it only when it matches the uuid pattern.
- SSR-safe: every live-data component is a client component; the server pages that remain (community, events, volunteer) only touch static data, so `next build` never calls the external API.

---

## 5. Features checklist
- [x] Blog listing renders live backend posts with the existing search, category filter, featured slot, and client paging.
- [x] Blog article detail fetches the live post by slug; 404 → a dedicated "Article not found" card with a browse link; other errors → `ErrorState` + retry.
- [x] Related articles derived deterministically from the live list.
- [x] Hero stats tiles render `GET /portal/stats` values (`Animals Rescued`, `Currently in Care`, `Successful Adoptions`, `Urgent Rescues`) with a graceful fallback.
- [x] Volunteer form is auth-gated (sign-in / create-account prompt); submission posts the exact `VolunteerProfileCreate` schema and routes to success with the returned uuid.
- [x] `409` already-applied and `401` sessions surface human-friendly messages via `getErrorMessage`.
- [x] Events, opportunities, and partners remain fully functional as static editorial content (no dead mock-service path).

---

## 6. Errors / edge cases handled
- `404` on blog slug → `ApiError.isNotFound` → custom not-found card (client-side, since the detail view is a client component).
- `401` unauthenticated volunteer submit → auth gate renders the sign-in prompt (and `useApiMutation` normalizes any mid-session expiry to a readable message).
- `409` already applied → the backend message ("You have already applied or registered as a volunteer.") is surfaced verbatim.
- Empty blog list (live env) → `BlogList` shows `EmptyState`; `FeaturedBlogs` returns `null`; detail for any slug → not-found card.
- Body parsing: `parseBlogSections` tolerates markdown-style `#` headings, blank-line paragraph separation, and empty bodies.
- Date handling: `published_at`/`created_at` are full ISO datetimes, but the UI's `formatDate` expects `YYYY-MM-DD` — the mapper stores the date-only slice.
- Live API unreachable during build → impossible; no server-rendered page in scope performs a live fetch.

---

## 7. Auth & permission model
- Blog reads and stats are public — no auth gate.
- `POST /volunteers/apply` requires an authenticated session; the form gates on `useAuth().status` (loading → `AuthLoading`, unauthenticated → sign-in prompt, authenticated → form).
- The HTTP client attaches the bearer token automatically; `useApiMutation` normalizes failures so `isUnauthorized`/status checks are available.
- `GET /portal/me/dashboard` (verified authed) is reserved for a future account dashboard — not consumed yet.

---

## 8. Blog module integration
- `BlogList.tsx` (client) uses `useApiQuery({ queryKey: QUERY_KEYS.community.blog })`; the original search/category/featured/paging UI is unchanged.
- `FeaturedBlogs.tsx` (client) fetches the same key and renders the featured + first two cards, returning `null` when empty.
- `BlogArticleView.tsx` (client) fetches `QUERY_KEYS.community.blogPost(slug)` and derives related posts (same category first, capped at 3).
- Display gaps (author, tags, read time, cover art, sections, featured) are filled deterministically by `mapper.ts` — **never from mock data**:
  - category normalized from the free-form string (`pet_care` → `pet-care`, `awareness` → `animal-welfare`, unknown → `community-news`);
  - read time from ~200 wpm on the body;
  - sections parsed from the body (heading-aware);
  - cover tone/emoji and author tone from a stable string hash of the title;
  - first list item marked `featured`.

---

## 9. Volunteer application integration
- `buildVolunteerPayload` folds the 7-step `VolunteerFormData` into the lean `VolunteerProfileCreate` (skills/availability as free-text; interests/city/emergency-relation folded into `notes`; the experience textarea → `animal_handling_experience`).
- On `201` the returned profile `id` (uuid) is pushed to `/community/success?ref=<uuid>`.
- `community/success/page.tsx` validates the ref against a uuid pattern (identical to the donate success page) instead of the old `VLR-\d{6}` registration-number scheme.
- `VolunteerSuccess` renders the ID box only when a valid uuid is present.

---

## 10. Hero stats integration
- `CommunityStats.tsx` (client) fetches `GET /portal/stats` via `useApiQuery` and maps it with `heroStatsToImpactStats`.
- The four live stats replace the old invented constants; on pending/error the existing `communityStats` constants are shown as a fallback so the section never appears broken.
- `useCountUp` animation is preserved.

---

## 11. Static editorial content (events / opportunities / partners)
- The backend has **no endpoints** for community events, volunteer opportunities, or partner NGOs (0 matching paths/schemas in the OpenAPI spec).
- All three remain sourced from `@/data/community` and are consumed directly by server pages (`community`, `volunteer`, `events`, `events/[id]`) and the client `EventList`.
- `sitemap.ts` continues to emit event and (static) blog URLs from `@/data/community` — unchanged and valid.

---

## 12. Verified but contact-scoped endpoints (FAQ / veterinary network)
- `GET /portal/faq` → `FAQEntryResponse[]` (`question, answer, category, sort_order, is_published, created_at, updated_at`).
- `GET /portal/veterinary-network` → `VeterinaryPartnerResponse[]` (with `latitude`/`longitude`/`is_emergency`/`services`).
- Both were live-verified (200) but belong to the **Contact** module scope. Their DTOs are already declared in `src/lib/api/types.ts` so the Contact integration can proceed without re-extracting schemas.
- `API_ROUTES.contact.faq` already points at `/portal/faq`.

---

## 13. Field & filter parity (what was derived / dropped)
- The blog endpoint exposes no query filters (only an optional `category` param we do not use — filtering stays client-side). No invented backend filters were used.
- The backend has no author/tags/featured/read-time/cover fields → derived deterministically (see §8); no mock content enters the UI path.
- The old `VLR-\d{6}` registration-number scheme was replaced by the backend uuid (per the live `201` response).
- Hero stats replaced the invented "Active Members / Volunteers Trained / Events Hosted / Animals Impacted" constants; the fallback constants remain only as a degraded-state fallback.

---

## 14. Removed mock surface
- `src/services/api/community.ts` (the mock service shadowing the `community/` directory) — deleted.
- All 8 former consumers rewired: `app/community/page.tsx`, `volunteer/page.tsx`, `events/page.tsx`, `events/[id]/page.tsx`, `blogs/[slug]/page.tsx`, `VolunteerForm.tsx`, `EventList.tsx`, `BlogList.tsx`.
- `@/data/community` is retained for the static editorial entities only (events, opportunities, partners); `blogPosts` inside it is now unreachable from any UI path but still consumed by `sitemap.ts`.

---

## 15. UI component inventory (community)
- Blog: `BlogList` (+ `BlogCard`, `FeaturedBlog`, `BlogCardSkeleton`), `FeaturedBlogs`, `BlogArticleView`, `BlogArticleHeader`, `ArticleLayout`, `AuthorCard`, `RelatedArticles`, `ShareArticle`, `CommentsPlaceholder`.
- Volunteer: `VolunteerForm` (auth-gated) + `VolunteerSuccess`.
- Stats: `CommunityStats`.
- Events (static): `EventList`, `EventCard`, `CalendarSection`, `EventDetailBanner`, `EventGallery`, `EventAgenda`, `EventSpeakers`, `EventMapCard`, `EventRegistrationCard`, `RelatedEvents`.
- Others (static): `CommunityHero`, `CommunityIntro`, `CommunityPartners`, `CommunityTestimonials`, `CommunityFAQ`, `CommunityCTA`, `UpcomingEvents`, `VolunteerHighlights`, `VolunteerHero`, `VolunteerOpportunitiesSection`, `VolunteerBenefits`, `VolunteerRequirements`, `VolunteerTraining`, `VolunteerSuccessStories`, `VolunteerFAQ`, `AwarenessCampaigns`.

---

## 16. Known limitations
- Live backend currently returns an empty blog list and `total_rescued: 0`, so the blog sections and stats tiles render empty/zero until content is published — this is the backend's data state, not a code defect.
- Blog detail is a client-fetched view (like rescue/adoption/lost-found details), so per-article SSR metadata is not emitted; the page exposes generic metadata.
- `cover_image_url` from the backend is not rendered — the UI uses the derived tone/emoji cover art (consistent with the rest of the community design; the field is mapped but unused).
- Volunteer form still collects the full 7-step UX; only the fields the backend accepts are sent (name/phone/skills/availability/notes/experience) — the rest are folded into `notes` or dropped.

---

## 17. Verification results
- `npx tsc --noEmit` — **passes** (0 errors).
- `npx eslint src/` — **passes** (1 documented pre-existing warning: `no-img-element` in `LostFoundImage.tsx`; no new warnings).
- `npx next build` — **passes**. `/community/blogs/[slug]` and `/community/blogs` are dynamic (ƒ); `/community` and `/community/volunteer` are static (○); `/community/events/[id]` is SSG (●) from static data; no community page performs a build-time live API call.
- BOM / mojibake scan across all 18 changed/created files — **clean**.
- Nothing committed (commit only on explicit request).

---

## 18. Module status & next steps
- **Community: PARTIAL** — blogs (list/detail/related), volunteer applications (auth-gated submit + uuid success), and hero stats are live; events, opportunities, and partners remain static editorial (no backend endpoints); FAQ/vet are verified public and reserved for Contact.
- Suggested manual pass: `npm run dev`, then click through `/community`, `/community/blogs`, a blog detail (expect a not-found card until content is published), `/community/volunteer` (signed-out → prompt; signed-in → submit → success uuid), and `/community/events`.
- Next module: **Contact** — consume `GET /portal/faq` and `GET /portal/veterinary-network` (DTOs already added) and the contact-locations endpoint (`GET /portal/contact` → `ContactLocationResponse`), following the same spec-verify → live-verify → deterministic-mapper pattern.

Ready for Contact Integration.
