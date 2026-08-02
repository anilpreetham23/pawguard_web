"use client";

/**
 * Auth context — the single source of truth for authentication state.
 *
 * Responsibilities:
 * - Restore the persisted session on boot (validating / refreshing tokens).
 * - Keep the current user profile in sync via the `/auth/me` query.
 * - Expose `login`, `verifyMfa`, `register`, and `logout` actions.
 * - Drive the documented MFA login flow (`preAuthToken` + `/auth/mfa/verify`).
 *
 * The request client in `@/lib/api/client.ts` handles token attachment and
 * transparent 401-refresh; this context only manages the high-level session
 * state the UI reacts to.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { queryClient } from "@/lib/react-query";
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  isAccessTokenValid,
  refreshAccessToken,
  setAuthTokens,
} from "@/lib/api/auth";
import {
  ApiError,
  API_STALE_TIME_MS,
  isApiError,
  QUERY_KEYS,
  useApiQuery,
  type AuthUser,
  type LoginResponse,
  type LoginResult,
  type MFARequiredResponse,
} from "@/lib/api";
import { authService, type RegisterRequest } from "@/services/api/auth";
import { getDeviceContext } from "./device";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

/** Credentials entered by the user (device context is added internally). */
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthContextValue {
  /** Session state machine: loading while restoring, then authenticated/unauthenticated. */
  status: AuthStatus;
  /** The signed-in user profile, or `null` when signed out. */
  user: AuthUser | null;
  /** True once a valid session is established. */
  isAuthenticated: boolean;
  /** True while the initial session is being restored. */
  isLoading: boolean;
  /** Non-null while a login is waiting on an MFA code. */
  preAuthToken: string | null;
  /** True when the login flow is awaiting an MFA code. */
  isMfaRequired: boolean;
  /** Sign in. Sets `preAuthToken` when the account requires MFA. */
  login: (credentials: LoginCredentials) => Promise<void>;
  /** Complete a login that requires MFA with a one-time code. */
  verifyMfa: (code: string) => Promise<void>;
  /** Abort a pending MFA login and return to the credentials step. */
  resetMfa: () => void;
  /** Create an account. Resolves with the new user's profile. */
  register: (data: RegisterRequest) => Promise<AuthUser>;
  /** Sign out: clear local state, best-effort revoke, redirect home. */
  logout: () => Promise<void>;
  /** True while the profile query is fetching for the first time. */
  isProfileLoading: boolean;
  /** Non-null when the profile query failed for a non-auth reason. */
  profileError: ApiError | null;
  /** Retry a failed profile fetch. */
  refetchProfile: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function isMfaRequiredResponse(result: LoginResult): result is MFARequiredResponse {
  return "mfa_required" in result && result.mfa_required === true;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  // `null` while the stored session is being validated on boot.
  const [hasSession, setHasSession] = useState<boolean | null>(null);
  const [preAuthToken, setPreAuthToken] = useState<string | null>(null);

  const preAuthTokenRef = useRef<string | null>(null);

  useEffect(() => {
    preAuthTokenRef.current = preAuthToken;
  }, [preAuthToken]);

  // Restore the persisted session: prefer a valid access token, otherwise try
  // a single refresh before giving up. `refreshAccessToken` clears tokens on
  // failure, so `hasSession` stays accurate.
  useEffect(() => {
    let cancelled = false;

    const restore = async () => {
      const accessToken = getAccessToken();
      const refreshToken = getRefreshToken();

      if (!accessToken && !refreshToken) {
        setHasSession(false);
        return;
      }
      if (isAccessTokenValid()) {
        setHasSession(true);
        return;
      }
      if (refreshToken) {
        const nextAccessToken = await refreshAccessToken();
        if (cancelled) return;
        setHasSession(nextAccessToken !== null);
        if (nextAccessToken === null) clearAuthTokens();
        return;
      }
      clearAuthTokens();
      setHasSession(false);
    };

    void restore();

    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch the profile whenever a session exists. The 401-refresh interceptor
  // transparently re-establishes expired sessions; if it fails the tokens are
  // cleared here and the derived session state falls back to unauthenticated.
  const meQuery = useApiQuery<AuthUser>({
    queryKey: QUERY_KEYS.auth.me,
    queryFn: async () => {
      try {
        return await authService.getMe();
      } catch (error) {
        if (isApiError(error) && error.isUnauthorized) {
          clearAuthTokens();
        }
        throw error;
      }
    },
    enabled: hasSession === true,
    retry: 0,
    staleTime: API_STALE_TIME_MS,
  });

  const completeAuth = useCallback((session: LoginResponse) => {
    setAuthTokens({
      accessToken: session.access_token,
      refreshToken: session.refresh_token,
    });
    setPreAuthToken(null);
    setHasSession(true);
    queryClient.setQueryData(QUERY_KEYS.auth.me, session.user);
  }, []);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      setPreAuthToken(null);
      const result = await authService.login({
        email: credentials.email,
        password: credentials.password,
        device: getDeviceContext(),
      });
      if (isMfaRequiredResponse(result)) {
        setPreAuthToken(result.pre_auth_token);
        return;
      }
      completeAuth(result);
    },
    [completeAuth]
  );

  const verifyMfa = useCallback(
    async (code: string) => {
      const token = preAuthTokenRef.current;
      if (!token) {
        throw new ApiError({
          message: "Your login session expired. Please sign in again.",
          kind: "validation",
          code: "MFA_SESSION_EXPIRED",
          status: null,
        });
      }
      const session = await authService.verifyMfa({
        pre_auth_token: token,
        code,
        device: getDeviceContext(),
      });
      completeAuth(session);
    },
    [completeAuth]
  );

  const resetMfa = useCallback(() => {
    setPreAuthToken(null);
  }, []);

  const register = useCallback(
    (data: RegisterRequest) => authService.register(data),
    []
  );

  const refetchProfile = useCallback(() => {
    void meQuery.refetch();
  }, [meQuery]);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // The primitive clears the local session regardless of server outcome.
    }
    setHasSession(false);
    setPreAuthToken(null);
    queryClient.removeQueries({ queryKey: QUERY_KEYS.auth.me });
    router.replace("/");
  }, [router]);

  // A 401 from `/auth/me` means the stored session is no longer valid.
  const sessionInvalid = meQuery.error?.isUnauthorized === true;
  const effectiveHasSession =
    hasSession === null ? null : hasSession && !sessionInvalid;
  const status: AuthStatus =
    effectiveHasSession === null
      ? "loading"
      : effectiveHasSession
        ? "authenticated"
        : "unauthenticated";

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user: meQuery.data ?? null,
      isAuthenticated: status === "authenticated",
      isLoading: status === "loading",
      preAuthToken,
      isMfaRequired: preAuthToken !== null,
      login,
      verifyMfa,
      resetMfa,
      register,
      logout,
      isProfileLoading: meQuery.isLoading,
      profileError: meQuery.error,
      refetchProfile,
    }),
    [
      status,
      meQuery.data,
      meQuery.isLoading,
      meQuery.error,
      preAuthToken,
      login,
      verifyMfa,
      resetMfa,
      register,
      logout,
      refetchProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
