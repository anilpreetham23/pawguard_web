/**
 * Shared API constants: timeouts, headers, route map, and query keys.
 *
 * Route paths are relative to `apiConfig.baseURL` (they do NOT include the
 * `/api/v1` prefix). Values are derived from the backend OpenAPI contract at
 * https://pawguard-backend-mqri.onrender.com/redoc
 */

/* -------------------------------------------------------------------------- */
/* Timeouts                                                                   */
/* -------------------------------------------------------------------------- */

export const API_TIMEOUT_MS = 15_000;
export const API_UPLOAD_TIMEOUT_MS = 60_000;
export const API_DEFAULT_RETRY = 1;
export const API_STALE_TIME_MS = 5 * 60 * 1000;

/* -------------------------------------------------------------------------- */
/* Token storage keys                                                         */
/* -------------------------------------------------------------------------- */

export const AUTH_TOKEN_STORAGE_KEYS = {
  accessToken: "pawguard.access_token",
  refreshToken: "pawguard.refresh_token",
} as const;

/* -------------------------------------------------------------------------- */
/* Headers                                                                    */
/* -------------------------------------------------------------------------- */

export const API_HEADERS = {
  json: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  multipart: {
    "Content-Type": "multipart/form-data",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Routes                                                                     */
/* -------------------------------------------------------------------------- */

export const API_ROUTES = {
  health: "/health",

  auth: {
    login: "/auth/login",
    register: "/auth/register",
    refresh: "/auth/refresh",
    mfaVerify: "/auth/mfa/verify",
    logout: "/auth/logout",
    logoutAll: "/auth/logout-all",
    me: "/auth/me",
    changePassword: "/auth/password/change",
  },

  adoption: {
    dogs: "/dogs",
    dog: (id: string) => `/dogs/${id}`,
    applications: "/adoptions",
    application: (id: string) => `/adoptions/${id}`,
  },

  rescue: {
    base: "/rescue",
    report: "/rescue/report",
    case: (id: string) => `/rescue/${id}`,
  },

  lostFound: {
    lost: "/lost-found/lost",
    found: "/lost-found/found",
  },

  donation: {
    base: "/donations",
    register: "/donations/register",
    checkout: "/donations/checkout",
    verify: "/donations/verify",
    history: "/donations/history",
    receipt: (id: string) => `/donations/${id}/receipt`,
    sponsorships: "/donations/sponsorships",
    mySponsorships: "/donations/sponsorships/my",
    sponsorship: (id: string) => `/donations/sponsorships/${id}`,
    sponsorshipStatus: (id: string) =>
      `/donations/sponsorships/${id}/status`,
    donors: "/donations/donors",
  },

  community: {
    blog: "/portal/blog",
    blogPost: (slug: string) => `/portal/blog/slug/${slug}`,
    stats: "/portal/stats",
    successStories: "/portal/success-stories",
    volunteers: "/volunteers",
    volunteerApply: "/volunteers/apply",
  },

  contact: {
    faq: "/portal/faq",
    locations: "/portal/contact",
    veterinaryNetwork: "/portal/veterinary-network",
    feedback: "/grievance/feedback",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Query keys (react-query)                                                   */
/* -------------------------------------------------------------------------- */

export const QUERY_KEYS = {
  auth: {
    me: ["auth", "me"] as const,
    sessions: ["auth", "sessions"] as const,
  },

  adoption: {
    pets: ["adoption", "pets"] as const,
    pet: (id: string) => ["adoption", "pets", id] as const,
    applications: ["adoption", "applications"] as const,
  },

  rescue: {
    cases: ["rescue", "cases"] as const,
    case: (id: string) => ["rescue", "cases", id] as const,
  },

  lostFound: {
    reports: ["lost-found", "reports"] as const,
    report: (id: string) => ["lost-found", "reports", id] as const,
  },

  donation: {
    campaigns: ["donation", "campaigns"] as const,
    campaign: (id: string) => ["donation", "campaigns", id] as const,
    history: ["donation", "history"] as const,
    receipts: ["donation", "receipts"] as const,
    sponsorships: ["donation", "sponsorships"] as const,
    order: (id: string) => ["donation", "orders", id] as const,
  },

  community: {
    blog: ["community", "blog"] as const,
    blogPost: (slug: string) => ["community", "blog", slug] as const,
    stats: ["community", "stats"] as const,
    volunteers: ["community", "volunteers"] as const,
  },

  contact: {
    faq: ["contact", "faq"] as const,
    locations: ["contact", "locations"] as const,
    veterinaryNetwork: ["contact", "veterinary-network"] as const,
    feedback: ["contact", "feedback"] as const,
  },
} as const;
