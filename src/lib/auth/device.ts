/**
 * Device context helpers for the backend's session tracking.
 *
 * The login/MFA endpoints accept an optional `device` object describing the
 * client. We send a stable, locally-generated device id so the backend can
 * correlate sessions per device.
 */

import type { DeviceContext } from "@/lib/api";

const DEVICE_ID_KEY = "pawguard.device_id";

function createDeviceId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `dev-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getOrCreateDeviceId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    let deviceId = window.localStorage.getItem(DEVICE_ID_KEY);
    if (!deviceId) {
      deviceId = createDeviceId();
      window.localStorage.setItem(DEVICE_ID_KEY, deviceId);
    }
    return deviceId;
  } catch {
    return null;
  }
}

/** Stable device context describing this browser/device. */
export function getDeviceContext(): DeviceContext {
  return {
    device_id: getOrCreateDeviceId(),
    device_type: "web",
  };
}
