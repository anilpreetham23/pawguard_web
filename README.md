This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## API Integration

PawGuard's frontend talks to a FastAPI backend (`https://pawguard-backend-mqri.onrender.com`, docs at `/redoc`). All request/response traffic is prepared and centralized — feature modules only ever import from the API layer, never from raw axios.

### Environment variables

Copy `.env.example` to `.env.local` (git-ignored) and adjust as needed:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Backend base URL **including** the `/api/v1` prefix. Used by `src/lib/api/config.ts`. |
| `NEXT_PUBLIC_SITE_URL` | Canonical public site URL for SEO metadata, sitemap, and robots. |

`src/lib/api/config.ts` reads these with safe fallbacks, so the app works even without an `.env` file.

### API layer layout

```
src/lib/api/                 # reusable infrastructure (import from "@/lib/api")
  config.ts                  # env-derived baseURL / timeouts
  constants.ts               # API_ROUTES, QUERY_KEYS, timeouts, headers
  types.ts                   # ApiResponse, PaginatedResponse, Page, auth DTOs
  errors.ts                  # ApiError + normalization + message helpers
  client.ts                  # axios client, interceptors, apiGet/apiPost/apiGetPage
  url.ts                     # buildQueryString / buildUrl / getApiUrl
  pagination.ts              # getPageCount / getPageRange / clampPage
  date.ts                    # formatApiDate / toApiDate / toApiDateTime
  not-implemented.ts         # placeholder marker (removed once all modules were wired to the live API)
  auth/                      # token storage, session, refresh, logout
  hooks/                     # useApiQuery / useApiMutation / useApiErrorMessage

src/services/api/<module>/   # feature services (one folder per future module)
  auth/  adoption/  rescue/  lost-found/  donation/  community/  contact/
```

### Response envelopes

The backend wraps responses in `{ success, data, message }` and paginated lists
in `{ success, data: { items }, meta: { total, page, page_size, total_pages } }`.
Errors use a separate envelope: `{ success: false, error: { code, message, details } }`
(422 validation failures put the field errors in `error.details`). The request
helpers unwrap these automatically:

```ts
import { apiGet, apiGetPage } from "@/lib/api";

const pet = await apiGet<Pet>("/dogs/buddy");      // returns envelope.data
const page = await apiGetPage<Pet>("/dogs", { page: 1, page_size: 20 }); // { items, meta }
```

### HTTP client

`src/lib/api/client.ts` is the single axios instance for the whole app. It:

- uses `NEXT_PUBLIC_API_BASE_URL` as `baseURL` and sets JSON headers
- attaches `Authorization: Bearer <access token>` on every request
- transparently refreshes the access token on `401` (single-flight, retries the
  original request) using `POST /auth/refresh`
- normalizes every failure into an `ApiError` (see below)
- exposes `apiRequest`, `apiGet`, `apiPost`, `apiPut`, `apiPatch`, `apiDelete`,
  and `apiGetPage` helpers

Authenticated requests happen automatically. Pass `{ auth: false }` to skip the
token (e.g. for public endpoints called before login).

### Error handling

Every rejected promise is an `ApiError` with:

- `kind`: `network` | `timeout` | `http` | `validation` | `unknown`
- `status`: numeric HTTP status or `null`
- `code`: the backend's error code (e.g. `INVALID_CREDENTIALS`) when present
- `isUnauthorized` (401), `isForbidden` (403), `isNotFound` (404),
  `isValidationError` (422), `isServerError` (5xx), `isNetworkError`,
  `isTimeoutError`
- `fieldErrors`: parsed validation errors for 422 responses

```ts
import { getErrorMessage, getFieldErrors } from "@/lib/api";

try {
  await adoptionService.submitApplication(data);
} catch (error) {
  const message = getErrorMessage(error);          // user-friendly string
  const fieldErrors = getFieldErrors(error);       // { loc, msg, type }[]
}
```

### Authentication infrastructure

`src/lib/api/auth` provides the primitives (no UI):

- `setAuthTokens`, `getAccessToken`, `getRefreshToken`, `clearAuthTokens`
- `isAuthenticated()`, `isAccessTokenValid()`
- `refreshAccessToken()` — single-flight refresh
- `logout()` — clears local tokens and best-effort revokes the server session

Tokens are stored in `localStorage` with an in-memory fallback for SSR. The
request client handles refresh automatically; you only need to persist tokens
from a login response and call `logout()` on sign-out.

### Authentication

Authentication is wired end-to-end. Routes: `/login`, `/register`,
`/account` (protected). Pages and flows:

| Concern | Location |
| --- | --- |
| Auth context + `useAuth()` | `src/lib/auth/auth-context.tsx` |
| Device context helper | `src/lib/auth/device.ts` |
| Server field-error mapping | `src/lib/auth/field-errors.ts` |
| Route guards | `src/components/auth/guards.tsx` (`RequireAuth`, `GuestOnly`) |
| Login / register / MFA forms | `src/components/sections/auth/` |
| Navbar sign-in / sign-out | `src/components/layout/navbar/AuthNav.tsx` |
| Feature service | `src/services/api/auth/` (`authService`) |

`AuthProvider` (mounted in `src/components/providers.tsx`) exposes:

```ts
const {
  user, status, isAuthenticated, isLoading,
  login, verifyMfa, resetMfa, register, logout,
} = useAuth();
```

- `login({ email, password })` — calls `POST /auth/login`. When the account has
  MFA enabled the backend returns `{ mfa_required, pre_auth_token }`; the form
  switches to a code step that calls `POST /auth/mfa/verify`.
- `register({ email, password, full_name, phone? })` — `POST /auth/register`;
  the backend requires a password of **at least 10 characters**.
- `logout()` — clears local tokens, best-effort revokes the server session, and
  redirects home.
- `status` — `loading` while restoring the stored session, then
  `authenticated` / `unauthenticated`. Tokens are validated on boot with a
  single refresh attempt.

Protect a future page by wrapping it in `RequireAuth` (redirects
unauthenticated visitors to `/login?next=<path>`); keep public auth pages away
from signed-in users with `GuestOnly`:

```tsx
<RequireAuth>
  <Dashboard />
</RequireAuth>
```

### Data fetching hooks

```ts
import { useApiQuery, useApiMutation, QUERY_KEYS } from "@/lib/api";

const { data, isLoading, error } = useApiQuery({
  queryKey: QUERY_KEYS.adoption.pet(id),
  queryFn: () => adoptionService.getPetById(id),
});

const mutation = useApiMutation<AdoptionSubmissionResult, AdoptionApplicationData>({
  mutationFn: (body) => adoptionService.submitApplication(body),
});
```

### How to add a new service

1. Pick the module folder under `src/services/api/<module>/` (create it if needed).
2. Create the service calls in the module's `index.ts`, e.g.
   `apiGet<Pet>(API_ROUTES.adoption.dog(id))`.
3. If the endpoint is new, add its route to `API_ROUTES` and a query key to
   `QUERY_KEYS` in `src/lib/api/constants.ts`.
4. Re-export the service from the module's `index.ts` barrel.
5. Consume it from components with `useApiQuery` / `useApiMutation`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
