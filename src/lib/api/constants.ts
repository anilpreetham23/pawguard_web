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
    sessions: "/auth/sessions",
    session: (id: string) => `/auth/sessions/${id}`,
    changePassword: "/auth/password/change",
    passwordResetRequest: "/auth/password/reset/request",
    passwordResetConfirm: "/auth/password/reset/confirm",
    emailVerifyRequest: "/auth/email/verify/request",
    emailVerifyConfirm: "/auth/email/verify/confirm",
    mfaEnroll: "/auth/mfa/enroll",
    mfaEnrollConfirm: "/auth/mfa/enroll/confirm",
    mfaDisable: "/auth/mfa/disable",
    oauthLogin: "/auth/oauth/login",
    oauthAccounts: "/auth/oauth/accounts",
    oauthLink: "/auth/oauth/link",
    oauthAccount: (id: string) => `/auth/oauth/accounts/${id}`,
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
    status: "/rescue/status",
  },

  lostFound: {
    lost: "/lost-found/lost",
    found: "/lost-found/found",
    matches: (reportId: string) => `/lost-found/lost/${reportId}/matches`,
    claimMatch: (matchId: string) => `/lost-found/matches/${matchId}/claim`,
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
    campaigns: "/donations/campaigns",
    campaign: (id: string) => `/donations/campaigns/${id}`,
  },

  community: {
    blog: "/portal/blog",
    blogPost: (slug: string) => `/portal/blog/slug/${slug}`,
    stats: "/portal/stats",
    successStories: "/portal/success-stories",
    successStory: (id: string) => `/portal/success-stories/${id}`,
    volunteers: "/volunteers",
    volunteerApply: "/volunteers/apply",
    volunteerShifts: "/volunteers/shifts",
    joinVolunteerShift: (shiftId: string) =>
      `/volunteers/shifts/${shiftId}/join`,
    attendanceCheckIn: (attendanceId: string) =>
      `/volunteers/attendance/${attendanceId}/check-in`,
    attendanceCheckOut: (attendanceId: string) =>
      `/volunteers/attendance/${attendanceId}/check-out`,
    volunteerCertificate: (profileId: string) =>
      `/volunteers/${profileId}/certificate`,
    volunteerServiceSummary: (profileId: string) =>
      `/volunteers/${profileId}/service-summary`,
    legal: "/portal/legal",
    legalDoc: (slug: string) => `/portal/legal/${slug}`,
    urgentAlerts: "/portal/urgent-alerts",
    transparency: "/portal/transparency",
    meDashboard: "/portal/me/dashboard",
  },

  contact: {
    faq: "/portal/faq",
    locations: "/portal/contact",
    veterinaryNetwork: "/portal/veterinary-network",
    feedback: "/grievance/feedback",
    grievance: "/grievance",
  },

  foster: {
    apply: "/fosters/apply",
    placementProgress: (placementId: string) =>
      `/fosters/placements/${placementId}/progress`,
    placementSupplies: (placementId: string) =>
      `/fosters/placements/${placementId}/supplies`,
  },

  settings: {
    publicContent: "/settings/public-content",
  },

  dashboards: {
    public: "/dashboards/public",
  },

  notifications: {
    list: "/notifications",
    unreadCount: "/notifications/unread-count",
    markRead: (id: string) => `/notifications/${id}/read`,
    markAllRead: "/notifications/read-all",
    notification: (id: string) => `/notifications/${id}`,
    preferences: "/notifications/preferences",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Query keys (react-query)                                                   */
/* -------------------------------------------------------------------------- */

export const QUERY_KEYS = {
  auth: {
    me: ["auth", "me"] as const,
    sessions: ["auth", "sessions"] as const,
    oauthAccounts: ["auth", "oauth", "accounts"] as const,
  },

  adoption: {
    pets: ["adoption", "pets"] as const,
    pet: (id: string) => ["adoption", "pets", id] as const,
    applications: ["adoption", "applications"] as const,
  },

  rescue: {
    cases: ["rescue", "cases"] as const,
    case: (id: string) => ["rescue", "cases", id] as const,
    status: ["rescue", "status"] as const,
  },

  lostFound: {
    reports: ["lost-found", "reports"] as const,
    report: (id: string) => ["lost-found", "reports", id] as const,
    matches: (reportId: string) =>
      ["lost-found", "matches", reportId] as const,
  },

  donation: {
    campaigns: ["donation", "campaigns"] as const,
    campaign: (id: string) => ["donation", "campaigns", id] as const,
    history: ["donation", "history"] as const,
    receipts: ["donation", "receipts"] as const,
    sponsorships: ["donation", "sponsorships"] as const,
    sponsorship: (id: string) => ["donation", "sponsorships", id] as const,
    order: (id: string) => ["donation", "orders", id] as const,
  },

  community: {
    blog: ["community", "blog"] as const,
    blogPost: (slug: string) => ["community", "blog", slug] as const,
    stats: ["community", "stats"] as const,
    volunteers: ["community", "volunteers"] as const,
    volunteerShifts: ["community", "volunteers", "shifts"] as const,
    successStory: (id: string) => ["community", "success-stories", id] as const,
    legal: ["community", "legal"] as const,
    legalDoc: (slug: string) => ["community", "legal", slug] as const,
    urgentAlerts: ["community", "urgent-alerts"] as const,
    transparency: ["community", "transparency"] as const,
    meDashboard: ["community", "me-dashboard"] as const,
  },

  contact: {
    faq: ["contact", "faq"] as const,
    locations: ["contact", "locations"] as const,
    veterinaryNetwork: ["contact", "veterinary-network"] as const,
    feedback: ["contact", "feedback"] as const,
  },

  foster: {
    profiles: ["foster", "profiles"] as const,
    placementProgress: (placementId: string) =>
      ["foster", "placements", placementId, "progress"] as const,
    placementSupplies: (placementId: string) =>
      ["foster", "placements", placementId, "supplies"] as const,
  },

  settings: {
    publicContent: ["settings", "public-content"] as const,
  },

  dashboards: {
    public: ["dashboards", "public"] as const,
  },

  notifications: {
    list: ["notifications", "list"] as const,
    unreadCount: ["notifications", "unread-count"] as const,
    preferences: ["notifications", "preferences"] as const,
  },
} as const;
