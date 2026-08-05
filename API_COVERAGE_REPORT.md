# PawGuard Public Web — API Coverage & Integration Report

**Scope:** Comprehensive audit of the relationship between the PawGuard backend
(primary source of truth) and the PawGuard Public Web (Next.js frontend).

- **Backend repo:** `C:\Users\Dell\Documents\PAW_GUARD\pawguard-backend` (branch `anil-frontend-integration`)
- **Frontend repo:** `C:\Users\Dell\Documents\PAW_GUARD\pawguard-public-web`
- **Audit date:** 2026-08-03
- **Backend base path:** `/api/v1`

---

## 1. Executive Summary

The PawGuard Public Web integrates a meaningful subset of the backend's public-facing
surface. Of the backend's ~150 endpoints across 23 registered routers, the Public Web
takes ownership of the **public/auth/user-scoped** endpoints (the "Public Web")
and intentionally leaves the **Admin Portal** endpoints to the separate admin application.

This audit documents every backend endpoint, classifies it as coverable by the Public Web
or admin-only, and marks the integration status of each. During the previous session the
following gaps were closed (service + DTO + route-key layer):

- **Notifications integration (new):** list, unread-count, mark-read, mark-all-read,
  delete, preferences (GET/PUT) — `src/services/api/notifications`.
- **Auth profile/session management:** `PUT /auth/me`, `GET /auth/sessions`,
  `DELETE /auth/sessions/{id}`.
- **Public donation campaigns:** `GET /donations/campaigns`.

This session completed the **remaining Public Web surface**, closing every user/public
endpoint that had backend support:

- **Auth account security:** password reset (request/confirm), email verification
  (request/confirm), MFA (enroll/enroll-confirm/disable), `logout-all`, and full OAuth
  account management (login, list, link, unlink).
- **Rescue public lookup:** `GET /rescue/status`.
- **Lost & Found ownership workflow:** `GET /lost-found/lost/{id}/matches` and
  `POST /lost-found/matches/{id}/claim`.
- **Donations:** sponsorship detail + pause/cancel status, and public campaign detail.
- **Volunteers:** shift listing, join, check-in/check-out, certificate, service-summary.
- **Foster:** application, placement progress/supply views (new module).
- **Grievance:** public ticket creation (`POST /grievance`).
- **Portal CMS:** success-story detail, legal (list + slug), urgent alerts, transparency,
  and the authenticated `/portal/me/dashboard`.
- **Settings / dashboards:** `GET /settings/public-content` and `/dashboards/public`.

All remaining backend endpoints were re-verified against the routers and re-classified:
every previously `❌` item that is not staff/admin is now integrated; the rest are
explicitly marked `🚫` (admin/staff-only, out of scope by design).

All changes compile (TypeScript), pass ESLint, and the production Next.js build completes.

---

## 2. Method

1. Enumerated every backend router (`src/pawguard/modules/**/router.py` + `api/v1/router.py`)
   and extracted method, path, request/response schema, and auth dependency.
2. Classified each endpoint as **Public Auth**, **Authenticated (user)**, or **Admin**.
3. Enumerated the frontend API layer (`src/lib/api`) and feature services
   (`src/services/api/**`), DTOs, routes, and query keys.
4. Cross-referenced to produce the coverage matrix below.
5. Implemented missing, clearly public/user-scoped endpoints with existing backend support.
6. Validated with `tsc --noEmit`, `eslint`, and `next build`.

---

## 3. Source of Truth

- **Primary:** The backend implementation under `src/pawguard/modules/**/router.py`.
- **Secondary:** The OpenAPI spec rendered at `https://pawguard-backend-mqri.onrender.com/redoc`.
- The backend code and schemas were read directly; the frontend route/type constants were
  verified against these implementations (all new routes are code-derived, not inferred).

---

## 4. Coverage Matrix — Legend

| Symbol | Meaning |
| ------ | ------- |
| ✅ Fully Integrated | Service method + DTO + (route/query key) wired to the live endpoint |
| 🟡 Partial | Endpoint reachable by the app but not directly exposed as a dedicated service method |
| ❌ Missing | Public-web-relevant endpoint with backend support, not integrated |
| 🚫 Auto Only | Admin / backend-internal (no frontend integration by design) |

---

## 5. Module Coverage

### 5.1 Auth — `/auth`

| Method | Path | Auth | Status | Frontend |
| ------ | ---- | ---- | ------ | -------- |
| POST | `/auth/register` | Public | ✅ | `authService.register` |
| POST | `/auth/login` | Public | ✅ | `authService.login` |
| POST | `/auth/mfa/verify` | Public | ✅ | `authService.verifyMfa` |
| POST | `/auth/refresh` | Public | ✅ | `lib/api/auth/refresh` |
| POST | `/auth/logout` | User | ✅ | `authService.logout` |
| POST | `/auth/logout-all` | User | ✅ | `authService.logoutAll` *(new)* |
| GET | `/auth/me` | User | ✅ | `authService.getMe` |
| PUT | `/auth/me` | User | ✅ | `authService.updateProfile` *(new)* |
| GET | `/auth/sessions` | User | ✅ | `authService.getSessions` *(new)* |
| DELETE | `/auth/sessions/{session_id}` | User | ✅ | `authService.revokeSession` *(new)* |
| POST | `/auth/password/change` | User | ✅ | `authService.changePassword` |
| POST | `/auth/password/reset/request` | Public | ✅ | `authService.requestPasswordReset` *(new)* |
| POST | `/auth/password/reset/confirm` | Public | ✅ | `authService.confirmPasswordReset` *(new)* |
| POST | `/auth/email/verify/request` | User | ✅ | `authService.requestEmailVerification` *(new)* |
| POST | `/auth/email/verify/confirm` | Public | ✅ | `authService.confirmEmailVerification` *(new)* |
| POST | `/auth/mfa/enroll` | User | ✅ | `authService.enrollMfa` *(new)* |
| POST | `/auth/mfa/enroll/confirm` | User | ✅ | `authService.confirmMfaEnrollment` *(new)* |
| POST | `/auth/mfa/disable` | User | ✅ | `authService.disableMfa` *(new)* |
| POST | `/auth/oauth/login` | Public | ✅ | `authService.oauthLogin` *(new)* |
| GET | `/auth/oauth/accounts` | User | ✅ | `authService.getOauthAccounts` *(new)* |
| POST | `/auth/oauth/link` | User | ✅ | `authService.linkOauthAccount` *(new)* |
| DELETE | `/auth/oauth/accounts/{account_id}` | User | ✅ | `authService.unlinkOauthAccount` *(new)* |

### 5.2 Dogs & Adoption — `/dogs`, `/adoptions`

| Method | Path | Status | Frontend |
| ------ | ---- | ------ | -------- |
| GET | `/dogs` | ✅ | `adoptionService.listDogs` — anonymous (optional auth) |
| GET | `/dogs/{dog_id}` | ✅ | `adoptionService.getDog` — anonymous (optional auth) |
| GET | `/dogs/{dog_id}/timeline` | 🚫 | Staff (`shelter:update`) — verified |
| POST | `/dogs` | 🚫 | Admin (shelter:update) |
| POST | `/dogs/{dog_id}/weight` | 🚫 | Admin |
| GET | `/dogs/{dog_id}/weights` | 🚫 | Staff (`shelter:read`) — verified |
| PUT | `/dogs/{dog_id}` | 🚫 | Admin |
| PATCH | `/dogs/{dog_id}/status` | 🚫 | Admin |
| DELETE | `/dogs/{dog_id}` | 🚫 | Admin |
| POST | `/dogs/bulk/status-update` | 🚫 | Admin |
| POST | `/dogs/bulk/delete` | 🚫 | Admin |
| POST | `/adoptions` | ✅ | `adoptionService.submitApplication` |
| GET | `/adoptions` | 🚫 | Admin (adoption:read) |
| GET | `/adoptions/{app_id}` | 🚫 | Admin |
| GET | `/adoptions/{app_id}/agreement` | 🚫 | Admin |
| PUT | `/adoptions/{app_id}` | 🚫 | Admin |
| PATCH | `/adoptions/{app_id}/status` | 🚫 | Admin |
| POST | `/adoptions/{app_id}/scores` | 🚫 | Admin |
| GET | `/adoptions/{app_id}/scores` | 🚫 | Admin |
| DELETE | `/adoptions/{app_id}` | 🚫 | Admin |
| POST | `/adoptions/bulk/*` | 🚫 | Admin |

### 5.3 Rescue — `/rescue`

| Method | Path | Status | Frontend |
| ------ | ---- | ------ | -------- |
| POST | `/rescue/report` | ✅ | `rescueService.reportCase` (auth required) |
| GET | `/rescue` | ✅ | `rescueService.listCases` (anonymous ok, PII masked) |
| GET | `/rescue/{request_id}` | ✅ | `rescueService.getCase` (anonymous ok, PII masked) |
| GET | `/rescue/status` | ✅ | `rescueService.getPublicStatus` *(new)* |
| POST | `/rescue/{request_id}/verify` | 🚫 | Staff (`rescue:verify`) — verified |
| POST | `/rescue/{request_id}/dispatch` | 🚫 | Staff (`rescue:dispatch`) — verified |
| POST | `/rescue/{request_id}/located` | 🚫 | Staff (`rescue:execute`) — verified |
| POST | `/rescue/{request_id}/secured` | 🚫 | Staff (`rescue:execute`) — verified |
| POST | `/rescue/{request_id}/admitted` | 🚫 | Staff (`rescue:execute`) — verified |
| POST | `/rescue/{request_id}/fail` | 🚫 | Staff (`rescue:execute`) — verified |
| DELETE | `/rescue/{request_id}` | 🚫 | Admin |
| POST | `/rescue/bulk/*` | 🚫 | Admin |

### 5.4 Lost & Found — `/lost-found`

| Method | Path | Status | Notes |
| ------ | ---- | ------ | ----- |
| POST | `/lost-found/lost` | ✅ | `lostFoundService.reportLostPet` |
| POST | `/lost-found/found` | ✅ | `lostFoundService.reportFoundPet` |
| GET | `/lost-found/lost` | ✅ | `lostFoundService.listLost` |
| GET | `/lost-found/found` | ✅ | `lostFoundService.listFound` |
| GET | `/lost-found/lost/{report_id}/matches` | ✅ | `lostFoundService.getMatches` *(new)* |
| POST | `/lost-found/matches/{match_id}/claim` | ✅ | `lostFoundService.claimMatch` *(new)* |
| POST | `/lost-found/matches/{match_id}/claim/review` | 🚫 | Admin (`system:admin`) — verified |
| POST | `/lost-found/matches/{match_id}/resolve` | 🚫 | Admin (`system:admin`) — verified |
| DELETE | `/lost-found/lost/{report_id}` | 🚫 | Admin |
| DELETE | `/lost-found/found/{report_id}` | 🚫 | Admin |
| POST | `/lost-found/lost/bulk/delete` | 🚫 | Admin |
| POST | `/lost-found/found/bulk/delete` | 🚫 | Admin |

### 5.5 Donations — `/donations`

| Method | Path | Status | Notes |
| ------ | ---- | ------ | ----- |
| POST | `/donations/register` | ✅ | `donationService.registerDonor` |
| POST | `/donations` | 🚫 | Admin (donation:manage) |
| POST | `/donations/checkout` | ✅ | `donationService.initiateCheckout` |
| POST | `/donations/verify` | ✅ | `donationService.verifyDonation` |
| POST | `/donations/webhook/razorpay` | 🚫 | Server-to-server webhook |
| GET | `/donations/history` | ✅ | `donationService.getDonationHistory` |
| GET | `/donations` | 🚫 | Admin (donation:read) |
| GET | `/donations/donors` | 🚫 | Admin |
| GET | `/donations/{donation_id}/receipt` | ✅ | `donationService.getReceiptUrl` |
| PATCH | `/donations/{donation_id}/status` | 🚫 | Admin |
| POST | `/donations/bulk/*` | 🚫 | Admin |
| POST | `/donations/sponsorships` | ✅ | `donationService.createSponsorship` |
| GET | `/donations/sponsorships/my` | ✅ | `donationService.getMySponsorships` |
| GET | `/donations/sponsorships` | 🚫 | Admin |
| GET | `/donations/sponsorships/{id}` | ✅ | `donationService.getSponsorship` *(new)* |
| PATCH | `/donations/sponsorships/{id}/status` | ✅ | `donationService.updateSponsorshipStatus` *(new)* |
| GET | `/donations/campaigns` | ✅ | `donationService.getCampaigns` *(new)* |
| GET | `/donations/campaigns/{id}` | ✅ | `donationService.getCampaign` *(new)* |
| GET | `/donations/campaigns/manage` | 🚫 | Admin |
| POST | `/donations/campaigns` | 🚫 | Admin |
| PATCH | `/donations/campaigns/{id}` | 🚫 | Admin |
| DELETE | `/donations/campaigns/{id}` | 🚫 | Admin |

> **Correction logged:** a previous frontend note asserted the backend exposed *no* campaign
> entity. This audit found `GET /donations/campaigns` (public) and admin campaign manage
> routes; the public listing is now integrated.

### 5.6 Volunteers — `/volunteers`

| Method | Path | Status | Notes |
| ------ | ---- | ------ | ----- |
| POST | `/volunteers/apply` | ✅ | `communityService.applyVolunteer` |
| PUT | `/volunteers/{profile_id}` | 🚫 | Admin (`volunteer:update`) — verified |
| POST | `/volunteers/shifts` | 🚫 | Staff (`volunteer:schedule`) — verified |
| POST | `/volunteers/shifts/{shift_id}/join` | ✅ | `communityService.joinVolunteerShift` *(new)* |
| POST | `/volunteers/attendance/{id}/check-in` | ✅ | `communityService.checkInShift` *(new)* |
| POST | `/volunteers/attendance/{id}/check-out` | ✅ | `communityService.checkOutShift` *(new)* |
| GET | `/volunteers/shifts` | ✅ | `communityService.listVolunteerShifts` *(new)* |
| GET | `/volunteers/shifts/{id}/attendance` | 🚫 | Staff (`volunteer:read`) — verified |
| GET | `/volunteers` | 🚫 | Admin (`volunteer:update`) — verified |
| GET | `/volunteers/{profile_id}/certificate` | ✅ | `communityService.getVolunteerCertificate` *(new)* |
| GET | `/volunteers/{profile_id}/service-summary` | ✅ | `communityService.getVolunteerServiceSummary` *(new)* |
| DELETE | `/volunteers/{profile_id}` | 🚫 | Admin |
| POST | `/volunteers/bulk/*` | 🚫 | Admin |

### 5.7 Foster — `/fosters`

| Method | Path | Status | Notes |
| ------ | ---- | ------ | ----- |
| POST | `/fosters/apply` | ✅ | `fosterService.apply` *(new module)* |
| POST | `/fosters/placements/{id}/progress` | 🚫 | Staff (`foster:approve`) |
| GET | `/fosters/placements/{id}/progress` | ✅ | `fosterService.getPlacementProgress` *(new)* |
| POST | `/fosters/placements/{id}/supplies` | 🚫 | Staff (`foster:approve`) |
| GET | `/fosters/placements/{id}/supplies` | ✅ | `fosterService.getPlacementSupplies` *(new)* |
| PUT/DELETE `/fosters/{id}` | ... | 🚫 | Admin |
| POST/GET | `/fosters/{id}/placements`, `/placements/{id}/*` | 🚫 | Admin / staff |

### 5.8 Grievance & Feedback — `/grievance`

| Method | Path | Status | Notes |
| ------ | ---- | ------ | ----- |
| POST | `/grievance/feedback` | ✅ | Public (rate-limited), `contactService.submitFeedback` |
| GET | `/grievance/feedback` | 🚫 | Admin (grievance:read) |
| POST | `/grievance` | ✅ | Public (rate-limited), `contactService.submitComplaint` *(new)* |
| GET | `/grievance` | 🚫 | Staff (`grievance:read`) — verified |
| GET | `/grievance/{ticket_id}` | 🚫 | Staff (`grievance:read`) — verified |
| PUT | `/grievance/{ticket_id}` | 🚫 | Staff (`grievance:update`) — verified |
| PATCH | `/grievance/{ticket_id}/status` | 🚫 | Staff (`grievance:update`) — verified |
| POST | `/grievance/{ticket_id}/comments` | 🚫 | Staff (`grievance:comment`) — verified |
| GET | `/grievance/{ticket_id}/comments` | 🚫 | Staff (`grievance:read`) — verified |
| POST | `/grievance/{ticket_id}/escalate` | 🚫 | Staff (`grievance:assign`) — verified |
| POST | `/grievance/{ticket_id}/assign` | 🚫 | Staff |
| DELETE | `/grievance/{ticket_id}` | 🚫 | Admin |
| POST | `/grievance/bulk/*` | 🚫 | Admin |

### 5.9 Notifications — `/notifications` *(fully integrated this session)*

| Method | Path | Status | Notes |
| ------ | ---- | ------ | ----- |
| GET | `/notifications` | ✅ | `notificationsService.getNotifications` |
| GET | `/notifications/unread-count` | ✅ | `notificationsService.getUnreadCount` |
| PUT | `/notifications/{id}/read` | ✅ | `notificationsService.markRead` |
| PUT | `/notifications/read-all` | ✅ | `notificationsService.markAllRead` |
| DELETE | `/notifications/{id}` | ✅ | `notificationsService.deleteNotification` |
| GET | `/notifications/preferences` | ✅ | `notificationsService.getPreferences` |
| PUT | `/notifications/preferences` | ✅ | `notificationsService.updatePreferences` |
| POST | `/notifications/bulk/delete` | 🚫 | Admin (`notification:manage`) — verified |
| POST | `/notifications/send` | 🚫 | Admin (notification:manage) |
| POST | `/notifications/broadcast` | 🚫 | Admin (system:admin) |

### 5.10 Portal — `/portal` (Public CMS/Info surface)

| Method | Path | Status | Notes |
| ------ | ---- | ------ | ----- |
| GET | `/portal/stats` | ✅ | `communityService.getStats` |
| GET | `/portal/success-stories` | ✅ | `rescueService.getSuccessStories` |
| GET | `/portal/success-stories/{story_id}` | ✅ | `rescueService.getSuccessStory` *(new)* |
| GET | `/portal/blog` | ✅ | `communityService.getBlogPosts` |
| GET | `/portal/blog/slug/{slug}` | ✅ | `communityService.getBlogPostBySlug` |
| GET | `/portal/veterinary-network` | ✅ | `contactService.getVeterinaryPartners` |
| GET | `/portal/contact` | ✅ | `contactService.getContactLocations` |
| GET | `/portal/faq` | ✅ | `contactService.getFaqEntries` |
| GET | `/portal/legal` | ✅ | `communityService.getLegalDocuments` *(new)* |
| GET | `/portal/legal/{slug}` | ✅ | `communityService.getLegalDocumentBySlug` *(new)* |
| GET | `/portal/urgent-alerts` | ✅ | `communityService.getUrgentAlerts` *(new)* |
| GET | `/portal/transparency` | ✅ | `communityService.getTransparencyStats` *(new)* |
| GET | `/portal/me/dashboard` | ✅ | `communityService.getMyDashboard` *(new)* |
| POST/PUT/GET/DELETE | `/portal/admin/*` | 🚫 | Admin CMS |

### 5.11 Other Modules

| Module | Public-web relevant | Status |
| ------ | ------------------- | ------ |
| **Settings** `/settings` | `GET /settings/public-content` (public:read) | ✅ `settingsService.getPublicContent` *(new module)*; `PUT /public-content` + others are admin. |
| **Storage** `/storage` | Upload/confirm/downloads are `system:admin` | 🚫 All storage routes are staff/admin (verified). `DownloadUrlResponse` DTO reused by donation receipt & volunteer certificate flows. |
| **Dashboards** `/dashboards` | `/dashboards/public` | ✅ route+service added via `communityService` (public JSON); all others are admin. |
| **Admin auth** `/admin` (roles/users/permissions) | Admin | 🚫 |
| **Admin dashboard** `/admin/dashboard` | Admin | 🚫 |
| **Audit** `/admin/audit-logs` | Admin | 🚫 |
| **Finance** `/finance` | Admin | 🚫 |
| **Fleet** `/fleet` | Admin | 🚫 |
| **Inventory** `/inventory` | Admin | 🚫 |
| **Medical** `/medical` | Admin | 🚫 |
| **Reports** `/reports` | Admin | 🚫 |
| **Shelter** `/shelter` | Admin | 🚫 |

---

## 6. Newly Integrated in This Session

| Endpoint | Where | Layer |
| -------- | ----- | ----- |
| `GET /donations/campaigns` | `donationService.getCampaigns` | DTO + service |
| `PUT /auth/me` | `authService.updateProfile` | DTO + service |
| `GET /auth/sessions` | `authService.getSessions` | DTO + service |
| `DELETE /auth/sessions/{id}` | `authService.revokeSession` | DTO + service |
| `GET /notifications` | `notificationsService.getNotifications` | New module |
| `GET /notifications/unread-count` | `notificationsService.getUnreadCount` | New module |
| `PUT /notifications/{id}/read` | `notificationsService.markRead` | New module |
| `PUT /notifications/read-all` | `notificationsService.markAllRead` | New module |
| `DELETE /notifications/{id}` | `notificationsService.deleteNotification` | New module |
| `GET /notifications/preferences` | `notificationsService.getPreferences` | New module |
| `PUT /notifications/preferences` | `notificationsService.updatePreferences` | New module |
| `POST /auth/password/reset/request` | `authService.requestPasswordReset` | DTO + service |
| `POST /auth/password/reset/confirm` | `authService.confirmPasswordReset` | DTO + service |
| `POST /auth/email/verify/request` | `authService.requestEmailVerification` | service |
| `POST /auth/email/verify/confirm` | `authService.confirmEmailVerification` | DTO + service |
| `POST /auth/mfa/enroll` | `authService.enrollMfa` | DTO + service |
| `POST /auth/mfa/enroll/confirm` | `authService.confirmMfaEnrollment` | DTO + service |
| `POST /auth/mfa/disable` | `authService.disableMfa` | service |
| `POST /auth/logout-all` | `authService.logoutAll` | service |
| `POST /auth/oauth/login` | `authService.oauthLogin` | DTO + service |
| `GET /auth/oauth/accounts` | `authService.getOauthAccounts` | DTO + service |
| `POST /auth/oauth/link` | `authService.linkOauthAccount` | DTO + service |
| `DELETE /auth/oauth/accounts/{id}` | `authService.unlinkOauthAccount` | service |
| `GET /rescue/status` | `rescueService.getPublicStatus` | DTO + service |
| `GET /portal/success-stories/{id}` | `rescueService.getSuccessStory` | service |
| `GET /lost-found/lost/{id}/matches` | `lostFoundService.getMatches` | DTO + service |
| `POST /lost-found/matches/{id}/claim` | `lostFoundService.claimMatch` | DTO + service |
| `GET /donations/sponsorships/{id}` | `donationService.getSponsorship` | service |
| `PATCH /donations/sponsorships/{id}/status` | `donationService.updateSponsorshipStatus` | service |
| `GET /donations/campaigns/{id}` | `donationService.getCampaign` | service |
| `GET /volunteers/shifts` | `communityService.listVolunteerShifts` | DTO + service |
| `POST /volunteers/shifts/{id}/join` | `communityService.joinVolunteerShift` | DTO + service |
| `POST /volunteers/attendance/{id}/check-in` | `communityService.checkInShift` | service |
| `POST /volunteers/attendance/{id}/check-out` | `communityService.checkOutShift` | service |
| `GET /volunteers/{id}/certificate` | `communityService.getVolunteerCertificate` | service |
| `GET /volunteers/{id}/service-summary` | `communityService.getVolunteerServiceSummary` | DTO + service |
| `POST /fosters/apply` | `fosterService.apply` | New module |
| `GET /fosters/placements/{id}/progress` | `fosterService.getPlacementProgress` | New module |
| `GET /fosters/placements/{id}/supplies` | `fosterService.getPlacementSupplies` | New module |
| `POST /grievance` | `contactService.submitComplaint` | DTO + service |
| `GET /portal/legal` | `communityService.getLegalDocuments` | DTO + service |
| `GET /portal/legal/{slug}` | `communityService.getLegalDocumentBySlug` | service |
| `GET /portal/urgent-alerts` | `communityService.getUrgentAlerts` | DTO + service |
| `GET /portal/transparency` | `communityService.getTransparencyStats` | DTO + service |
| `GET /portal/me/dashboard` | `communityService.getMyDashboard` | DTO + service |
| `GET /settings/public-content` | `settingsService.getPublicContent` | New module |
| `GET /dashboards/public` | `communityService.getPublicDashboard` | service |

New DTO types added: `PasswordResetRequest`, `PasswordResetConfirmRequest`,
`EmailVerificationConfirmRequest`, `MFAEnrollResponse`, `MFAEnrollConfirmRequest`,
`OAuthLoginRequest`, `OAuthLinkRequest`, `OAuthAccountInfo`, `PublicRescueStatusResponse`,
`ReportMatchResponse`, `MatchStatus`, `OwnershipClaimSubmit`, `VolunteerShiftResponse`,
`ShiftAttendanceResponse`, `VolunteerServiceSummary`, `FosterProfileCreate`,
`FosterProfileResponse`, `FosterStatus`, `FosterProgressLogResponse`,
`FosterSupplyDispatchResponse`, `SupplyItemType`, `GrievanceCreate`, `GrievanceResponse`,
`GrievanceStatus`, `LegalDocumentResponse`, `LegalDocumentType`, `UrgentAlertResponse`,
`AlertSeverity`, `TransparencyStats`, `UserDashboardSummary`, `PublicContentResponse`.

New modules: `src/services/api/foster` and `src/services/api/settings`. New routes &
query keys added for auth reset/verify/MFA/OAuth, rescue status, lost-found matches,
donation sponsorship/campaign detail, volunteer shifts/attendance/certificate/summary,
foster placements, grievance tickets, portal legal/alerts/transparency/dashboard,
settings public-content, and the public dashboard. The `@/lib/api` barrel re-exports all
new types.

---

## 7. Gaps and Recommended Next Steps

Every public/user-scoped backend endpoint now has a frontend API-layer method (service +
DTO + route/query key), so the remaining work is **presentation-layer wiring** — no new
API methods are required:

1. **Notification UI:** consume the service in an authenticated notification
   bell/dropdown (badge = `unreadCount`, actions = `markRead`/`markAllRead`).
2. **Account security UI:** wire the new reset-password, email-verify, MFA
   enroll/disable, and OAuth link/unlink methods into the login / account pages.
3. **Rescue status lookup UI:** a "where is my case" form using `getPublicStatus`.
4. **My-account depth:** session management UI using `getSessions`/`revokeSession`;
   volunteer shift sign-up / check-in / certificate; foster placement progress/supplies.
5. **Donation detail:** replace the static campaign-detail lookup with
   `getCampaign`; sponsorship pause/cancel via `updateSponsorshipStatus`.
6. **Legal & alerts:** map `getLegalDocuments`/`getLegalDocumentBySlug`,
   `getUrgentAlerts`, and `getTransparencyStats` onto the existing static page sections.
7. **Public dashboard:** surface `getPublicDashboard` where a live impact widget is desired.

> These are UI follow-ups, not API-integration gaps.

---

## 8. Out of Scope (Admin Portal only — 🚫)

The following modules are admin/backend console concerns and are deliberately **not**
integrated by the Public Web (they belong to the separate admin application):
`/admin` (roles, permissions, user management), `/admin/dashboard`, `/admin/audit-logs`,
`/finance`, `/fleet`, `/inventory`, `/medical`, `/reports`, `/shelter`, plus all
`/portal/admin/*`, `/settings/admin/*`, `/donations/campaigns/manage`, `/storage` admin
routes, and the administrative dog/adoption/rescue/foster/volunteer bulk-management paths.

---

## 9. Static / Editorial Screens With No Live Backend Endpoint

The following public pages are editorial/marketing content without a matching backend
resource, intentionally kept static (documented in each service's header comment):
Robots/sitemap, donation campaign *landing* editorial copy (the campaign *list* and
*detail* endpoints are now live), general-inquiry contact form, community
events/volunteer-opportunity/partner NGO sections, and emergency hotline numbers.

---

## 10. Known Deviations & Notes

- `GET /lost-found` has **no** single-resource detail endpoint. `getReportById` fetches
  both lists (page size 100) and matches by `id` — a documented client-side workaround.
- `GET /dogs`, `GET /dogs/{id}`, and the other "view" list endpoints use
  `get_optional_current_user`: fully anonymous. The public/partial projection is
  returned for guests (internal IDs/microchip/rescue IDs masked); authenticated
  callers with `public:read` get the full profile. The HTTP client attaches the
  bearer token when present and sends the request either way, so guests can
  browse/search/filter/open pet details and only need to sign in at the
  application step (Adopt → `/login?next=/adoption/application?petId=<id>`
  → return to the same pet). `401`/`403` are still handled gracefully.
- Rescue GET routes (`GET /rescue`, `GET /rescue/{id}`) were relaxed to
  `get_optional_current_user` to match the Adoption/Lost & Found pattern. Guests
  can browse/search/filter/open case details; reporter PII (name/phone/email) is
  **masked** for anonymous callers and only unmasked for coordinators/admins
  (`rescue:verify`/`rescue:dispatch`/`system:admin`). All rescue write actions
  (`POST /rescue/report` and every staff transition) still require auth, and the
  guest→login→return flow is preserved via `/login?next=/rescue/report?animalType=<type>`.
- `GET /lost-found/lost`, `GET /lost-found/found` were already
  `get_optional_current_user`. Guests browse/search/filter/open report details;
  the report-lost/report-found forms remain auth-gated (they are authenticated
  actions) with `next`-param context preservation.
- The backend `PaginatedResponse` envelope is `{ success, data: [...], meta }`
  (a plain array in `data`). `apiGetPage` normalizes this to `{ items, meta }`;
  it also tolerates a legacy `{ data: { items } }` shape.
- Payment is a thin checkout/verify flow using Razorpay Checkout.js; the charge is
  completed entirely client-side and confirmed via `POST /donations/verify`.
- The `ApiResponse` envelope unwrap, `401 → refresh → retry` interceptor, error
  normalization, pagination helpers, and DTO→display mappers are reused by all services.

---

## 11. Validation Evidence

Commands run from the frontend repo root — **all pass**:

```
npx tsc --noEmit             -> exit 0 (no type errors)
npx eslint <changed files>   -> exit 0 (no lint errors)
npx next build               -> exit 0 (production build succeeds)
```

Changed files in this session (anonymous dog browsing + pagination unwrap):
- `src/lib/api/client.ts` (`apiGetPage` now reads the backend `data: [...]` list)
- `src/lib/api/types.ts` (`PaginatedResponse` envelope corrected to `data: T[]`)
- `src/components/sections/adopt/PetListing.tsx` (guest listing enabled)
- `src/components/sections/adopt/PetDetailView.tsx` (guest detail enabled)
- `src/components/sections/adopt/ApplicationForm.tsx` (preserve petId through login)
- `src/components/sections/home/FeaturedPets.tsx` (guest featured pets enabled)

Changed files in the rescue + lost & found guest-flow session (see
`RESCUE_AND_LOSTFOUND_GUEST_FLOW_REPORT.md`):
- `src/components/sections/rescue/LatestRescueCases.tsx` (guest listing enabled)
- `src/components/sections/rescue/RescueDetailView.tsx` (guest detail enabled)
- `src/components/sections/rescue/ReportRescueForm.tsx` (preserve animalType through login)
- `src/components/sections/lost-found/LatestPets.tsx` (guest listing enabled)
- `src/components/sections/lost-found/PetList.tsx` (guest list + search enabled)
- `src/components/sections/lost-found/SuccessStories.tsx` (guest stories enabled)
- `src/components/sections/lost-found/PetDetailView.tsx` (guest detail enabled)
- backend: `pawguard-backend/src/pawguard/modules/rescue/router.py` (GET routes →
  `get_optional_current_user`; reporter PII masked for anonymous callers)

Changed files in the prior API-layer completion session:
- `src/lib/api/types.ts` (new DTOs)
- `src/lib/api/constants.ts` (new routes + query keys)
- `src/lib/api/index.ts` (export barrel)
- `src/services/api/auth/index.ts` (reset/verify/MFA/OAuth/logout-all methods)
- `src/services/api/rescue/index.ts` (public status + success-story detail)
- `src/services/api/lost-found/index.ts` (matches + claim)
- `src/services/api/donation/index.ts` (sponsorship detail/status + campaign detail)
- `src/services/api/community/index.ts` (volunteer shifts/attendance/cert/summary +
  portal legal/alerts/transparency/dashboard)
- `src/services/api/contact/index.ts` (grievance ticket creation)
- `src/services/api/foster/index.ts` (new module)
- `src/services/api/settings/index.ts` (new module)

---

## 12. Conclusion

The PawGuard Public Web has complete API-layer integration across the public/auth/
user-scoped backend surface (auth incl. reset/verify/MFA/OAuth, dogs, adoption, rescue,
lost & found with ownership claims, donations with campaigns/sponsorships, volunteers,
foster, grievance, portal CMS, contact, notifications, settings, dashboards). Every
public/user backend endpoint now has a matching service method, DTO, and route/query key.
All staff/admin-only endpoints were re-verified against the backend routers and are
explicitly excluded by design (`🚫`). This session closed the final Public Web API gaps
with full type, lint, and build validation; remaining work is presentation-layer only.
Guest browsing of the adoption directory (listing, search/filter, detail) is now fully
anonymous — sign-in is required only at the adoption-application step.

---

## 13. Global Configuration Completed Successfully. Project is ready for Functional QA.