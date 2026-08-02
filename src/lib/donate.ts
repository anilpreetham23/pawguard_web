import { currencySymbol } from "@/constants/donate";
import { donationCampaigns } from "@/data/donate";
import type { DonationCampaign } from "@/types";

const currencySymbols: Record<string, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
  AUD: "A$",
  CAD: "C$",
  AED: "د.إ",
};

export function formatCurrency(amount: number): string {
  return `${currencySymbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function formatCurrencyExact(amount: number): string {
  return `${currencySymbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format an amount in the currency returned by the live donation backend
 * (e.g. `₹500.00` for INR). Falls back to the currency code for unknown codes.
 */
export function formatAmount(
  amount: number,
  currency = "INR"
): string {
  const symbol = currencySymbols[currency] ?? `${currency} `;
  return `${symbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatRelativeDate(dateString: string): string {
  const date = new Date(`${dateString}T00:00:00`);
  const diff = Math.floor(
    (Date.now() - date.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diff <= 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff < 7) return `${diff} days ago`;
  return formatDate(dateString);
}

export function campaignProgress(raised: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(Math.round((raised / goal) * 100), 100);
}

export function findDonationCampaignById(
  id: string
): DonationCampaign | undefined {
  return donationCampaigns.find((campaign) => campaign.id === id);
}

export function relatedDonationCampaigns(
  campaign: DonationCampaign,
  limit = 3
): DonationCampaign[] {
  const sameCategory = donationCampaigns.filter(
    (c) => c.id !== campaign.id && c.category === campaign.category
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = donationCampaigns.filter(
    (c) => c.id !== campaign.id && c.category !== campaign.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
