# PawGuard Public Website — Production Cleanup Report

**Date:** 2026-08-01
**Scope:** Pre-Final-QA production-readiness audit and cleanup of `pawguard-public-web`.
**Backend:** `https://pawguard-backend-mqri.onrender.com/api/v1` (OpenAPI spec reviewed for endpoint availability).

---

## 1. Dead / unused code removed

### Deleted files (0 remaining references)

| File | Contents removed |
|---|---|
| `src/data/pets.ts` | 556-line mock pet dataset used only by `FeaturedPets` — now replaced with live API data. |
| `src/lib/api/not-implemented.ts` | Placeholder helper with no consumers after all modules were wired to the live API. |
| `src/components/sections/donate/CampaignGrid.tsx` | Dead component, 0 references. |
| `src/components/sections/donate/PaymentCard.tsx` | Dead component, 0 references. |
| `src/components/sections/donate/StatisticsCards.tsx` | Dead component, 0 references. |
| `src/components/sections/donate/ImpactCard.tsx` | Dead component, only referenced by the dead `StatisticsCards`. |

### Removed dead types (`src/types/index.ts`)

- `RescueSubmissionResult`
- `LostFoundSubmissionResult`
- `VolunteerSubmissionResult`
- `ContactSubmissionResult`

### Removed dead API config

- `export { notImplemented }` from `src/lib/api/index.ts` (barrel).
- `API_ROUTES.community.events` and `QUERY_KEYS.community.events/event` from `src/lib/api/constants.ts`.

### Verified NOT dead (kept)

- `BlogGalleryImage`, `BlogQuote` — consumed by `ArticleLayout.tsx` via `post.quote` / `post.gallery`.
- All service modules (`auth`, `adoption`, `rescue`, `lost-found`, `donation`, `community`, `contact`) — each has live consumers via `useApiQuery` / `useApiMutation`.

---

## 2. Placeholder images eliminated

- The **only** remote placeholder images in the app were `placehold.co` URLs in the home `FeaturedPets` section.
- `src/components/sections/home/FeaturedPets.tsx` was rewritten to fetch **live adoptable pets** from `GET /dogs` (`adoptionService.listDogs`, `is_adoptable: true`, newest first, limit 3) with:
  - auth gating + sign-in prompt,
  - permission notice (backend `public:read` gating),
  - loading skeleton, error state, empty state,
  - `PetCard` grid reuse.
- `next.config.ts` no longer needs `images.remotePatterns` — the config is now empty (placeholder host allowlist removed).

> Note: UI text/calendar "Placeholder" components (`CalendarPlaceholder`, `CommentsPlaceholder`) are deliberate UI states, not image placeholders, and remain.

---

## 3. Mock data trimmed

- `src/data/rescue.ts`: **~700 lines of dead mock data removed** (`rescueVolunteers`, `rescueCases`, `successStories`). Only `rescueCenters` (6 entries) retained for the rescue-center directory, which has no public backend endpoint.

---

## 4. Data / pages that intentionally remain static (backend limitation)

The backend OpenAPI spec has **no** public endpoint for these, so they stay as static editorial content:

| Area | Status |
|---|---|
| Community events, volunteer opportunities, partner NGOs, awareness campaigns, testimonials | Static from `src/data/community.ts`. `FeaturedBlogs` + `CommunityStats` are **live**. |
| Donation campaigns, featured causes, partner NGOs | Static from `src/data/donate.ts` (no campaign entity in spec). Donation checkout/history are **live** (`/portal/donation/*`). |
| Rescue-center directory | Static `rescueCenters` in `src/data/rescue.ts`. Rescue reporting is **live**. |
| Newsletter form | Client-side simulation — no newsletter endpoint in spec. |
| Contact form | Client-side simulation (documented design decision); `POST /grievance/feedback` service is wired and live. |
| Marketing stats (`rescueStats`, `donateStats`, about impact stats) | Static numbers; only `/portal/stats` exists (community fields) and is **live** in `CommunityStats`. |
| Emergency hotline | Stays hardcoded (`emergencyContacts[0]` in `src/constants/rescue.ts`) — all 3 live `/portal/contact` records have `is_emergency_hotline: false`. Contact module sections use the live endpoint. |
| Sitemap editorial URLs | Blog posts, community events, campaigns from static data — intentional for SEO of editorial content. |

---

## 5. Other audit results (clean)

- **TODO/FIXME comments:** none found.
- **`console.log` / `debugger`:** none found.
- **Env vars:** `NEXT_PUBLIC_API_BASE_URL` (config) and `NEXT_PUBLIC_SITE_URL` (sitemap/robots/layout) both used; no unused or undefined vars.
- **Broken imports:** none — `tsc --noEmit` clean.
- **Duplicate DTOs / services / components:** none found. (`form-elements.tsx` files are distinct; no duplicate services.)
- **Unused API routes/query keys:** removed (see §1). Remaining `API_ROUTES.community.volunteers` points to a real admin-gated endpoint and is unused only because the list view is static — left for future admin work.
- **Encoding:** BOM scan of all touched files — clean.

---

## 6. Validation

| Check | Result |
|---|---|
| `npx tsc --noEmit` | 0 errors |
| `npx eslint src/` | 0 errors, 1 pre-existing warning (see §7) |
| `npx next build` | Success — 52 pages, all routes intact (build 16.2.12, Turbopack) |
| `npx next lint` / BOM scan | Clean |

---

## 7. Remaining known warning (pre-existing, deliberate)

`src/components/sections/lost-found/LostFoundImage.tsx:102` — `@next/next/no-img-element`.

This `<img>` is intentional: lost/found records reference **signed, short-lived storage URLs** from the backend, and the component needs `onError` to gracefully fall back to a tone/emoji tile when a photo is missing or expired. `next/image` is unsuitable for expiring signed URLs without a custom loader / `unoptimized` handling. Not changed to avoid regressing photo rendering.

---

## 8. Documentation updated

- `README.md`: removed stale references to the deleted `not-implemented.ts` placeholder pattern.

---

## Conclusion

The project is ready for **Final QA**. The codebase is clean of mock pet data, placeholder images, dead components/services/types, and stale API config. Anything still static is a deliberate, documented backend-limitation decision rather than dead code.
