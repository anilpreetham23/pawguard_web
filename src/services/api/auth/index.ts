/**
 * Auth feature service.
 *
 * Feature-level API calls for authentication. Request/response shapes are
 * derived from the backend OpenAPI contract:
 *   https://pawguard-backend-mqri.onrender.com/redoc
 *
 * Token storage, refresh, and low-level logout live in `@/lib/api/auth`;
 * this service is the only module that knows how to reach the auth endpoints.
 */

import { API_ROUTES, apiGet, apiPost } from "@/lib/api";
import { logout as clearSessionAndNotify } from "@/lib/api/auth";
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  LoginResult,
  MFAVerifyRequest,
} from "@/lib/api";

/** `POST /auth/register` request body (per OpenAPI `RegisterRequest`). */
export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
  phone?: string | null;
}

/** `POST /auth/password/change` request body. */
export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
}

export const authService = {
  /**
   * `POST /auth/login` — returns a full session, or an MFA challenge when the
   * account has MFA enabled (`{ mfa_required, pre_auth_token }`).
   */
  login(body: LoginRequest): Promise<LoginResult> {
    return apiPost<LoginResult>(API_ROUTES.auth.login, body);
  },

  /** `POST /auth/mfa/verify` — completes an MFA challenge and returns tokens. */
  verifyMfa(body: MFAVerifyRequest): Promise<LoginResponse> {
    return apiPost<LoginResponse>(API_ROUTES.auth.mfaVerify, body);
  },

  /** `POST /auth/register` — creates an account and returns its profile. */
  register(body: RegisterRequest): Promise<AuthUser> {
    return apiPost<AuthUser>(API_ROUTES.auth.register, body);
  },

  /**
   * `POST /auth/logout` — clears the local session and best-effort revokes the
   * server session. Resolves even if the server call fails.
   */
  logout(): Promise<void> {
    return clearSessionAndNotify({ notifyServer: true });
  },

  /** `GET /auth/me` — fetch the current user profile. */
  getMe(): Promise<AuthUser> {
    return apiGet<AuthUser>(API_ROUTES.auth.me);
  },

  /** `POST /auth/password/change` — update the current password. */
  changePassword(body: ChangePasswordRequest): Promise<null> {
    return apiPost<null>(API_ROUTES.auth.changePassword, body);
  },
};

export type { LoginRequest };
