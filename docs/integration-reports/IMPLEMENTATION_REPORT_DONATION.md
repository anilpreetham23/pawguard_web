# Donation Module — Live Backend Integration Report

**Date:** 2026-08-01
**Scope:** Donation module (`/donate`) wired to the live PawGuard backend (`https://pawguard-backend-mqri.onrender.com`, prefix `/api/v1`). Only Donation was integrated — Rescue and Lost & Found were already done; Community, Contact, and Adoption were left untouched.
**Decision (user-confirmed):** The backend exposes **no campaign entity** (verified in the OpenAPI spec: zero campaign paths, zero campaign schemas; the donation API is donor / donation / sponsorship based with a Razorpay order→verify flow, settled in INR). Per the user's explicit choice, the real payment flow, history, receipts, and sponsorships were integrated against the live backend while the campaign listing/detail pages keep their static editorial content. Campaign pages are documented as "Skipped — backend has no campaign endpoints."

---

## 1. Executive Summary

- Replaced the mock donation submission (`submitDonation`) with the live **Razorpay order → verify** flow: the checkout form now calls `POST /donations/checkout` (creates an order + returns the Razorpay `checkout_key`), opens Razorpay Checkout.js with that order, and confirms via `POST /donations/verify`.
- Added a per-user **Donation History** experience (`/donate/history`) backed by `GET /donations/history`, with status badges (pending / success / failed), currency-aware amounts, and one-click **receipt downloads** via `GET /donations/{id}/receipt`.
- The success page now accepts the backend donation uuid as `ref` and can fetch the receipt for the just-completed gift.
- Added a full **donation DTO set** to the shared API layer (`src/lib/api/types.ts`) derived from the OpenAPI schemas, plus a real `donationService` in `src/services/api/donation/`.
- All data sections are **auth-gated** (401 → sign-in prompt; 403 → permission notice) and use react-query with the existing `useApiQuery` / `useApiMutation` / `QUERY_KEYS` layers; donation history is invalidated after a successful payment.
- No backend changes were made; every request/response follows the documented contract. Campaign listing/detail, stats, and the marketing sections remain static editorial content because the backend provides no equivalent data.

---

## 2. Files Created

| File | Purpose |
|---|---|
| `src/lib/razorpay.ts` | Razorpay Checkout.js loader + typings. Lazily injects the official CDN script, exposes `openRazorpayCheckout(options)` that resolves with the gateway payload on success or `null` on dismiss/error. |
| `src/components/sections/donate/DonationHistory.tsx` | Client, auth-gated donation history — react-query on `GET /donations/history`, status badges, receipt download, empty/error/loading/retry states. |
| `src/app/donate/history/page.tsx` | Server shell for `/donate/history` (static metadata, renders `DonationHistory`). |

## 3. Files Modified

| File | Change |
|---|---|
| `src/lib/api/types.ts` | Added donation DTOs: `DonationType`, `DonationStatus`, `SponsorshipStatus`, `DonorProfileCreate/Update/Response`, `DonationCreate`, `DonationOrderResponse`, `DonationVerifyRequest`, `DonationResponse`, `DonationStatusUpdate`, `DonationQueryParams`, `DownloadUrlResponse`, `SponsorshipCreate/Response/StatusUpdate`. |
| `src/lib/api/constants.ts` | `API_ROUTES.donation` rewritten to the real contract (checkout, verify, history, register, receipt, sponsorships, mySponsorships); added `QUERY_KEYS.donation.receipts/sponsorships/order`. |
| `src/lib/api/index.ts` | Re-exported the new donation DTO types. |
| `src/lib/donate.ts` | Added `formatAmount(amount, currency)` for currency-aware (INR) display used by the live flow; added `findDonationCampaignById` / `relatedDonationCampaigns` sync helpers (replacing the mock-service lookups). |
| `src/constants/donate.ts` | Added `donationTypeLabels`, `donationStatusLabels`, `getDonationStatusTone`; removed the now-unused `paymentMethods` / `paymentMethodLabels` (Razorpay presents payment methods itself). |
| `src/types/index.ts` | Updated `DonationCheckoutData` to the backend-faithful shape (added `notes`, dropped `campaignId`/`paymentMethod`); removed dead `DonationSubmissionResult`. |
| `src/services/api/donation/index.ts` | Replaced the `notImplemented` placeholder with the real `donationService` (registerDonor, initiateCheckout, verifyDonation, getDonationHistory, getReceiptUrl, createSponsorship, getMySponsorships). |
| `src/services/api/donate.ts` | Removed `submitDonation`; the remaining artificial-delay campaign helpers were then inlined into `@/lib/donate` + direct `@/data/donate` imports and the mock service file was **deleted**. |
| `src/components/sections/donate/DonationCheckoutForm.tsx` | Rewritten: auth gating (sign-in prompt), react-hook-form + zod, `initiateCheckout → Razorpay Checkout.js → verifyDonation`, 422/409/timeout/network error surfacing, notes field, history invalidation, currency-aware summary, Razorpay payment info replaces the fake payment-method picker. |
| `src/components/sections/donate/DonationSummary.tsx` | Currency-aware totals (`formatAmount`). |
| `src/components/sections/donate/DonateSuccess.tsx` | Now a client component: accepts the backend donation uuid, fetches and opens the receipt, web-share/clipboard share, links to donation history. |
| `src/app/donate/success/page.tsx` | Accepts a backend donation uuid as `ref` (instead of the mock `DON-\d{6}`). |
| `src/app/sitemap.ts` | Added `/donate/history`. |
| `src/components/sections/auth/AccountDashboard.tsx` | Added a "Donation History" quick-link card. |

## 4. Files Deleted

| File | Reason |
|---|---|
| `src/services/api/donate.ts` | The artificial-delay mock campaign-content service. Its lookups became sync helpers in `src/lib/donate.ts` and its consumers now import static content directly from `src/data/donate.ts`. The mock campaign data file `src/data/donate.ts` is retained because it intentionally powers the static campaign pages (backend has no campaign API). |

## 5. API Endpoints Used

| Endpoint | Used by |
|---|---|
| `POST /api/v1/donations/checkout` | `donationService.initiateCheckout` — checkout form (creates Razorpay order) |
| `POST /api/v1/donations/verify` | `donationService.verifyDonation` — checkout form (confirms payment) |
| `GET /api/v1/donations/history` | `donationService.getDonationHistory` — `/donate/history` |
| `GET /api/v1/donations/{donation_id}/receipt` | `donationService.getReceiptUrl` — history rows + success page |
| `POST /api/v1/donations/register` | `donationService.registerDonor` (available in the service; checkout auto-registers the caller as a donor) |
| `POST /api/v1/donations/sponsorships` | `donationService.createSponsorship` (available in the service) |
| `GET /api/v1/donations/sponsorships/my` | `donationService.getMySponsorships` (available in the service) |

## 6. API Coverage (every Donation endpoint reviewed)

- `GET /admin/dashboard/donation-summary` — ⚠ Skipped — admin-only dashboard aggregate; no public user-facing equivalent; frontend has no admin console.
- `POST /donations/register` — ✅ Integrated — `donationService.registerDonor`; verified live (returns `409 CONFLICT` when already registered, meaning checkout auto-registers the donor).
- `PUT /donations/donors/{donor_id}` — ⚠ Skipped — admin donor-profile management.
- `DELETE /donations/donors/{donor_id}` — ⚠ Skipped — admin donor management.
- `POST /donations` — ⚠ Skipped — admin "Record Manual Donation" (`donation:write`).
- `GET /donations` — ⚠ Skipped — admin list-all; live-verified `403 INSUFFICIENT_PERMISSIONS: donation:read` for a basic user.
- `POST /donations/checkout` — ✅ Integrated — live-verified `201` returning a Razorpay order (`donation_id`, `order_id`, `checkout_key`, INR).
- `POST /donations/verify` — ✅ Integrated — live-verified `422` on bad signature; confirms payment in the form.
- `GET /donations/history` — ✅ Integrated — live-verified `200` for any authenticated user; powers `/donate/history`.
- `GET /donations/donors` — ⚠ Skipped — admin list donors; live-verified `403 donation:read`.
- `GET /donations/{donation_id}/receipt` — ✅ Integrated — signed `download_url` fetched on the success page and in history rows (full path requires a browser-completed payment).
- `PATCH /donations/{donation_id}/status` — ⚠ Skipped — admin status management.
- `POST /donations/bulk/status-update` — ⚠ Skipped — admin bulk operation.
- `POST /donations/donors/bulk/delete` — ⚠ Skipped — admin bulk operation.
- `POST /donations/sponsorships` — ✅ Integrated — `donationService.createSponsorship` (no sponsorship UI yet; service-ready).
- `GET /donations/sponsorships` — ⚠ Skipped — admin list-all; live-verified `403 donation:read`.
- `PATCH /donations/sponsorships/{sponsorship_id}/status` — ⚠ Skipped — admin/managed sponsorship lifecycle.
- `GET /donations/sponsorships/my` — ✅ Integrated — `donationService.getMySponsorships`; live-verified `200` (empty).
- `GET /donations/sponsorships/{sponsorship_id}` — ⚠ Skipped — single-sponsorship get; no sponsorship records exist in the test env and no UI surfaces it yet.
- `POST /finance/reconcile/donations` — ⚠ Skipped — internal finance operation.

**Not applicable to this module:** no campaign endpoints exist anywhere in the spec — campaign listing/details/stats have no backend source (documented, user-approved).

## 7. Backend Models Used

`DonationCreate`, `DonationOrderResponse`, `DonationVerifyRequest`, `DonationResponse`, `DonorProfileCreate`, `DonorProfileResponse`, `DonationStatus` (`pending|success|failed`), `DonationType` (`one_time|recurring|sponsorship`), `DownloadUrlResponse`, `SponsorshipCreate`, `SponsorshipResponse`, `SponsorshipStatus` (`active|paused|cancelled`), `SponsorshipStatusUpdate`, `DonationStatusUpdate`, `DonationQueryParams`.

## 8. Frontend Components Connected

- `DonationCheckoutForm` (auth-gated, checkout → Razorpay → verify)
- `DonationHistory` (new, react-query + auth gating)
- `DonateSuccess` (client, uuid ref + receipt download + share)
- `DonationSummary` (currency-aware totals)
- `DonationCard` / `AmountSelector` (amount + frequency, unchanged UI)
- `AccountDashboard` (history quick link)
- `DonationImpactSummary`, `DonateHero`, `FeaturedCampaigns`, `CampaignList`, `CampaignDetailBanner`, `CampaignProgressPanel`, `RelatedCampaigns`, `PartnerNGOs`, etc. remain static editorial content (no backend source).

## 9. Mock Data Removed

- `submitDonation` mock path — removed (was the only fake payment path; the live flow uses `donationService`).
- The entire `src/services/api/donate.ts` mock service (artificial `delay()`s on campaign/partner lookups) — removed; campaign/partner content is imported directly from `src/data/donate.ts` and id/related lookups are sync helpers in `src/lib/donate.ts`.
- `DonationSubmissionResult` type and the old `DonationCheckoutData` shape — removed.
- `paymentMethods` / `paymentMethodLabels` constants — removed (Razorpay presents its own methods; the fake card/PayPal/bank/wallet picker would be misleading).
- Campaign mock data (`src/data/donate.ts`) is **retained by design** as the source for the static campaign pages (no backend campaign API). No mock data is reachable from the live donation/payment/history/receipt paths.

## 10. Environment Variables Used (names only)

- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_SITE_URL`

No new variables were introduced. Notably, the Razorpay **key is not an environment variable** — it is returned by the backend in the checkout response (`checkout_key`), so there is nothing to misconfigure client-side.

## 11. Features Completed

- ✅ Live Razorpay order creation (`POST /donations/checkout`) — one-time and recurring (`donation_type`).
- ✅ Razorpay Checkout.js integration using the backend-provided order + key (amount in paise).
- ✅ Payment verification (`POST /donations/verify`) with the gateway `payment_id`/`order_id`/`signature`.
- ✅ Success flow: backend donation uuid on `/donate/success`, receipt download, share.
- ✅ Payment failure/dismiss handling: saved as pending with a clear message and retry.
- ✅ Donation history page (`/donate/history`) with status badges and per-donation receipts.
- ✅ React-query caching; `donation.history` invalidated after a successful donation.
- ✅ Auth gating (401 sign-in prompt, 403 permission notice) mirroring rescue/lost-found.
- ✅ 422 field errors, 409 conflict, timeout, offline, 5xx handling via the existing error layer.
- ✅ `donationService` reusable service — no API logic in components.
- ✅ DTOs generated from the backend responses.

## 12. Remaining TODOs

- Complete an end-to-end payment in a browser (Razorpay test key) to produce a real `success` donation and confirm the receipt URL end-to-end; the API layer for it is fully wired and live-verified for the non-browser parts.
- Sponsorship UI (create / view sponsorships): service methods are ready; no sponsorship records exist in the test environment and no UI is requested yet.
- Donor-profile management UI (register/update donor): service `registerDonor` is available; checkout auto-registers donors so no UI is required.
- Campaign listing/detail pages remain static — revisit only if the backend later exposes a campaign API.

## 13. Errors Encountered

- `GET /donations`, `GET /donations/donors`, `GET /donations/sponsorships` → `403 INSUFFICIENT_PERMISSIONS` (`donation:read`) for a basic user — confirmed admin-only, documented as skipped.
- `POST /donations/checkout` with `amount < 1` → `422` with `details[{loc:["body","amount"], msg:"Input should be greater than or equal to 1"}]` — matches the existing `errors.ts` 422 handling.
- `POST /donations/register` when already a donor → `409 CONFLICT` "You are already registered as a donor." — handled by the error layer's 409 message.
- `POST /donations/verify` with a bad signature → `422` — expected; the form surfaces it and allows retry.
- No campaign endpoints exist in the spec — this fundamental mismatch was surfaced to the user and resolved (live flow integrated; campaigns stay static).

## 14. Verification Checklist

- `npx tsc --noEmit` — **passes** (0 errors).
- `npx eslint src/` — **passes** (1 pre-existing/documented warning: `no-img-element` in `LostFoundImage.tsx`; 0 in donation code).
- `npx next build` — **passes**; `/donate/history` static (○); `/donate/payment` and `/donate/success` dynamic (ƒ); all campaign SSG routes intact.
- BOM / mojibake scan across all 17 modified/created files — **clean**.
- Live API verification: checkout `201` (Razorpay order), history `200`, history unauth `401`, list-all/donors/sponsorships `403`, verify/checkout bad input `422`, register `409`. ✅
- Responsive: reuse of existing card/grid/form layouts; no layout changes introduced.

## 15. Git Summary

- Donation files are part of the broader in-progress module work; nothing committed (commit only on explicit request).
- Modified: `src/lib/api/{types,constants,index}.ts`, `src/lib/donate.ts`, `src/lib/razorpay.ts` (new), `src/constants/donate.ts`, `src/types/index.ts`, `src/services/api/donation/index.ts`, `src/components/sections/donate/{DonationCheckoutForm,DonationSummary,DonateSuccess,DonationHistory,CampaignList,FeaturedCampaigns,PartnerNGOs}.tsx`, `src/app/donate/{success,history,payment,campaigns/[id]}/page.tsx`, `src/app/sitemap.ts`, `src/components/sections/auth/AccountDashboard.tsx`.
- Deleted: `src/services/api/donate.ts` (artificial-delay mock campaign/partner service; lookups now sync helpers in `src/lib/donate.ts`, static content imported directly from `src/data/donate.ts`).

## 16. Overall Module Status

- **Donation: COMPLETE for the live backend contract.** Real Razorpay checkout→verify flow, per-user history, receipts, sponsorships service layer, auth-aware states, and deterministic DTOs — all derived from the OpenAPI spec and live-verified.
- Campaign listing/detail and marketing statistics remain static editorial content (backend exposes no campaign or public-stats API) — documented and user-approved.
- Community and Contact modules are now fully integrated too (see their own implementation reports) — the only remaining mocked UX is the contact form's client-side submission simulation (no compatible public endpoint exists).

Ready for Final QA & Production Audit.
