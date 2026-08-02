/**
 * Donation feature service.
 *
 * Feature-level API calls for the donation module. Request/response shapes
 * are derived from the backend OpenAPI contract:
 *   https://pawguard-backend-mqri.onrender.com/redoc
 *
 * Donation endpoints are authenticated. The Razorpay order/verify flow is
 * deliberately thin here — checkout creates the order, the client completes
 * payment in Razorpay Checkout.js, then `verifyDonation` confirms it. The
 * per-user `GET /donations/history` and `GET /donations/{id}/receipt`
 * endpoints power the "My Donations" experience.
 *
 * NOTE: the backend exposes NO campaign entity. The frontend's campaign
 * listing/detail pages are static editorial content sourced directly from
 * `@/data/donate` (see `@/lib/donate` for lookup/related-campaign helpers);
 * they are intentionally not wired to the live donation API.
 */

import { API_ROUTES, apiGet, apiPost } from "@/lib/api";
import type {
  DonationCreate,
  DonationOrderResponse,
  DonationResponse,
  DonationVerifyRequest,
  DonorProfileCreate,
  DonorProfileResponse,
  DownloadUrlResponse,
  SponsorshipCreate,
  SponsorshipResponse,
} from "@/lib/api";

export const donationService = {
  /** `POST /donations/register` — create (or ensure) the caller's donor profile. */
  registerDonor(data: DonorProfileCreate): Promise<DonorProfileResponse> {
    return apiPost<DonorProfileResponse>(API_ROUTES.donation.register, data);
  },

  /** `POST /donations/checkout` — create a payment-provider order for a donation. */
  initiateCheckout(data: DonationCreate): Promise<DonationOrderResponse> {
    return apiPost<DonationOrderResponse>(API_ROUTES.donation.checkout, data);
  },

  /** `POST /donations/verify` — verify a completed payment against the gateway. */
  verifyDonation(data: DonationVerifyRequest): Promise<DonationResponse> {
    return apiPost<DonationResponse>(API_ROUTES.donation.verify, data);
  },

  /** `GET /donations/history` — the current user's donations. */
  getDonationHistory(): Promise<DonationResponse[]> {
    return apiGet<DonationResponse[]>(API_ROUTES.donation.history);
  },

  /** `GET /donations/{id}/receipt` — signed download URL for a donation receipt. */
  getReceiptUrl(donationId: string): Promise<DownloadUrlResponse> {
    return apiGet<DownloadUrlResponse>(
      API_ROUTES.donation.receipt(donationId)
    );
  },

  /** `POST /donations/sponsorships` — sponsor a specific dog. */
  createSponsorship(data: SponsorshipCreate): Promise<SponsorshipResponse> {
    return apiPost<SponsorshipResponse>(
      API_ROUTES.donation.sponsorships,
      data
    );
  },

  /** `GET /donations/sponsorships/my` — the current user's sponsorships. */
  getMySponsorships(): Promise<SponsorshipResponse[]> {
    return apiGet<SponsorshipResponse[]>(API_ROUTES.donation.mySponsorships);
  },
};

export type {
  DonationCreate,
  DonationOrderResponse,
  DonationResponse,
  DonationVerifyRequest,
  DonorProfileCreate,
  DonorProfileResponse,
  DownloadUrlResponse,
  SponsorshipCreate,
  SponsorshipResponse,
};
