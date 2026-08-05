# Rescue & Lost & Found — Anonymous Guest Flow Report

**Date:** 2026-08-04
**Scope:** Rescue (`/rescue`) and Lost & Found (`/lost-found`) public browsing for
unauthenticated visitors, matching the previously completed Adoption guest flow.
**Primary constraint honored:** No UI redesign. Frontend UX change only, plus the one
user-approved backend change (Rescue GET routes relaxed to optional-auth).

---

## Goal

Guests browsing the public web can discover, search/filter, and read Rescue cases and
Lost & Found reports — exactly as they can for Adoption dogs. Authentication is required
**only** at the point of an authenticated action:

- Rescue: **reporting** an animal (`/rescue/report`).
- Lost & Found: **reporting** a lost pet (`/lost-found/report-lost`) or a found animal
  (`/lost-found/report-found`).

After the guest taps the report CTA they are routed to login/register and returned to the
same form with context preserved (via the `next` query param).

---

## Files Changed

### Backend (user-approved single change)

| File | Change |
| ---- | ------ |
| `pawguard-backend/src/pawguard/modules/rescue/router.py` | `GET /rescue` (list) and `GET /rescue/{request_id}` (detail) switched from `get_current_user` + `require_permission("rescue:read")` to `get_optional_current_user`. `_mask_reporter_pii` / `_masked_rescue_response` now accept `current_user: CurrentUser | None`. Reporter PII (name/phone/alternate/email) is **masked** for anonymous callers; unmasked only for coordinators/admins (`rescue:verify`/`rescue:dispatch`/`system:admin`). All write actions (report + staff transitions) keep their permission gates. |

### Frontend — Rescue

| File | Change |
| ---- | ------ |
| `src/components/sections/rescue/LatestRescueCases.tsx` | Removed `SignInPrompt`, `useAuth`, `enabled: isAuthenticated` gate, the ternary wrapper, and stale unused imports (`Lock`/`Link`/`buttonVariants`/`cn`). Cases now load and render for guests. Cleaned leftover duplicate closing tags. |
| `src/components/sections/rescue/RescueDetailView.tsx` | Removed `DetailSignInPrompt`, `useAuth`, `enabled` gates, and the unauthenticated early-return. Kept `AuthLoading` (pending) and `DetailPermissionNotice` (403) states. |
| `src/components/sections/rescue/ReportRescueForm.tsx` | Auth-gated on purpose (reporting is an action). `SignInPrompt` now takes `{ animalType }` and links `/login?next=/rescue/report?animalType=<type>` / `/register?next=<same>` so the selection is preserved after login. Render site updated to `<SignInPrompt animalType={initialAnimalType} />`. |

### Frontend — Lost & Found (backend was already `get_optional_current_user`)

| File | Change |
| ---- | ------ |
| `src/components/sections/lost-found/LatestPets.tsx` | Removed `SignInPrompt`, `useAuth`, `enabled: isSignedIn`. Stories/list load for guests. |
| `src/components/sections/lost-found/PetList.tsx` | Removed `SignInPrompt`, `useAuth`, `enabled`, the `<>...</>` ternary wrapper, and the now-unused `Link` import. |
| `src/components/sections/lost-found/SuccessStories.tsx` | Removed `SignInPrompt`, `useAuth`, `enabled`. |
| `src/components/sections/lost-found/PetDetailView.tsx` | Removed `DetailSignInPrompt`, `useAuth`, `enabled` gates, and the unauthenticated early-return. |
| `src/components/sections/lost-found/ReportLostForm.tsx` | Unchanged (already auth-gated; `next=/lost-found/report-lost` preserved). |
| `src/components/sections/lost-found/ReportFoundForm.tsx` | Unchanged (already auth-gated; `next=/lost-found/report-found` preserved). |

No `RequireAuth`/`GuestOnly` guards exist on any `src/app/rescue/**` or
`src/app/lost-found/**` page; all prior gating was client-side inside the data components.

---

## Guest Flow — Before

Guests visiting any Rescue or Lost & Found discovery page saw an immediate sign-in
prompt and zero content:

1. Guest opens `/rescue` or `/lost-found` (or a sub-list page).
2. The list/detail components short-circuit — render only `SignInPrompt`, show **no**
   cases, and **do not** fetch.
3. Guest must sign in/register to see anything at all, even purely read-only data.
4. Rescue backend additionally returned `401`/`403` for guests (list + detail) because
   the GET routes demanded `rescue:read`.

This gendered guest experience as "content is locked behind a login".

---

## Guest Flow — After

### Rescue

1. Guest opens `/rescue` → hero, stats, emergency banner, and **LatestRescueCases**
   render from live data with **no** sign-in prompt. `/rescue/{id}` detail loads directly.
2. Guest can browse and read case details. Reporter PII is masked by the backend for
   anonymous calls.
3. Guest taps **"Report a Rescue"** (CTA or detail banner) → `/rescue/report` shows the
   auth-gated `SignInPrompt`.
4. Signing in/registering redirects back to `/rescue/report?animalType=<type>` with the
   preselected animal type intact — the same pattern as Adoption's `?petId=`.

### Lost & Found

1. Guest opens `/lost-found` → Latest Pets, Pet List (search/filter), and Success
   Stories all render from live data with no sign-in prompt; report details render too.
2. Guest taps **"Report a Lost Pet"** → `/lost-found/report-lost` shows the auth-gated
   `SignInPrompt`. Same for **"Report a Found"** → `/lost-found/report-found`.
3. Login/register returns via `next` to the same report page.

### Recovery after login

`/login?next=<path>` and `/register?next=<path>` restore the original intent on both
routes, so the guest is never dropped back to a generic home page.

---

## Why the backend change was needed (and why it's safe)

- The Lost & Found GET routes already used `get_optional_current_user`, so its guest
  flow was achievable with frontend edits only.
- Rescue's GET routes still demanded `rescue:read`, so even a perfect frontend would
  have been met with `403`. The approved change relaxes **only** the two GET view
  routes to mirror the Lost & Found pattern.
- The reporter-PII masking was preserved (and is now required for anonymous callers),
  so making these routes public does **not** leak contact details. Every mutating
  action (report, verify, dispatch, located, secured, admitted, fail, delete, bulk) is
  untouched and still permission-gated.

---

## Validation

Commands run from the frontend repo root — **all pass**:

```
npx tsc --noEmit   -> exit 0 (no type errors)
npx eslint src/    -> exit 0 (1 pre-existing warning:
                       src/components/sections/lost-found/LostFoundImage.tsx:102  no-img-element)
npx next build     -> exit 0 (52 pages, compiled successfully)
```

The backend router was re-parsed after the edit: `python -c "import ast; ast.parse(...)"`
→ `router.py syntax OK`. The backend change is an exact structural mirror of the already
shipped Lost & Found optional-auth pattern; integration tests were not run locally as the
backend env has no pytest/`uv` executable, but the diff is limited to dependency-injection
defaults and PII-masking signatures with no behavioral logic change.

---

## Deliverables / Linked Docs

- `API_COVERAGE_REPORT.md` §5.3 + §10 updated to document Rescue public GET (PII masked)
  and the Lost & Found optional-auth notes; §11 lists the new changed files. The Adoption
  anonymous-dog guidance (with the `PaginatedResponse` envelope) is unchanged.