/**
 * Razorpay Checkout.js loader + typings.
 *
 * The donation backend returns an `DonationOrderResponse` whose
 * `provider` is `"razorpay"` and whose `checkout_key` is the Razorpay key id.
 * The client opens Razorpay's hosted Checkout.js with that order id; success
 * is reported back through the standard `razorpay_payment_id` /
 * `razorpay_order_id` / `razorpay_signature` payload, which the backend
 * `POST /donations/verify` endpoint validates.
 *
 * The script URL is the official Razorpay Checkout.js CDN (referenced by the
 * OpenAPI description: "the client uses this to open the provider's checkout
 * (e.g. Razorpay Checkout.js)").
 */

export interface RazorpayPrefill {
  name?: string;
  email?: string;
  contact?: string;
}

export interface RazorpayCheckoutOptions {
  /** The Razorpay key id returned by the backend (`checkout_key`). */
  key: string;
  /** Amount in the provider's base unit (paise for INR). */
  amount: number;
  currency: string;
  name?: string;
  description?: string;
  /** The order id returned by `POST /donations/checkout`. */
  order_id: string;
  prefill?: RazorpayPrefill;
  /** Called with the verification payload on a successful payment. */
  handler?: (response: RazorpayPaymentResponse) => void;
  /** Called when the payment modal reports an error. */
  onerror?: (response: unknown) => void;
  modal?: {
    /** Called when the user closes the modal without paying. */
    ondismiss?: () => void;
    confirm_close?: boolean;
  };
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface RazorpayInstance {
  open: () => void;
  close: () => void;
}

export interface RazorpayConstructor {
  new (options: RazorpayCheckoutOptions): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

const CHECKOUT_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

let scriptPromise: Promise<void> | null = null;

/**
 * Lazily inject Razorpay's Checkout.js into the page and resolve once loaded.
 * The script is loaded at most once per session.
 */
export function loadRazorpayCheckoutScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Razorpay Checkout.js can only be loaded in the browser.")
    );
  }

  if (window.Razorpay) return Promise.resolve();

  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = CHECKOUT_SCRIPT_URL;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null;
        reject(
          new Error("Unable to load the payment provider. Please try again.")
        );
      };
      document.head.appendChild(script);
    });
  }

  return scriptPromise;
}

/**
 * Open the Razorpay Checkout modal for a backend-created order.
 * Resolves with the verification payload on success, or `null` when the user
 * dismisses the modal / the payment errors out.
 */
export async function openRazorpayCheckout(
  options: RazorpayCheckoutOptions
): Promise<RazorpayPaymentResponse | null> {
  await loadRazorpayCheckoutScript();
  if (!window.Razorpay) {
    throw new Error("Unable to load the payment provider. Please try again.");
  }

  return new Promise((resolve) => {
    const instance = new window.Razorpay!({
      ...options,
      modal: {
        ondismiss: () => resolve(null),
        ...options.modal,
      },
      handler: (response) => resolve(response),
      onerror: () => resolve(null),
    });
    instance.open();
  });
}
