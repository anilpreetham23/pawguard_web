"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  HandHeart,
  Loader2,
  Lock,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import Container from "@/components/layout/container";
import { AuthLoading } from "@/components/auth/guards";
import DonationCard from "@/components/sections/donate/DonationCard";
import DonationSummary from "@/components/sections/donate/DonationSummary";
import {
  FieldError,
  FormLabel,
  inputClass,
  textareaClass,
} from "@/components/sections/donate/form-elements";
import { useAuth } from "@/lib/auth/auth-context";
import { queryClient } from "@/lib/react-query";
import {
  getErrorMessage,
  QUERY_KEYS,
  useApiMutation,
} from "@/lib/api";
import { openRazorpayCheckout } from "@/lib/razorpay";
import { donationService } from "@/services/api/donation";
import { defaultPresetAmounts } from "@/constants/donate";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { DonationCheckoutData, DonationFrequency } from "@/types";
import { siteConfig } from "@/config/site";

interface DonationCheckoutFormProps {
  campaignId?: string;
  campaignTitle?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s().-]{7,16}$/;

const checkoutSchema = z.object({
  amount: z
    .string()
    .min(1, "Please choose or enter a donation amount")
    .refine(
      (val) => Number.parseFloat(val) > 0,
      "Please enter a valid amount"
    )
    .refine(
      (val) => Number.parseFloat(val) <= 2000000,
      "Amount cannot exceed ₹2,000,000"
    ),
  frequency: z.enum(["once", "monthly"]),
  donorName: z.string().min(2, "Please enter your full name"),
  email: z.string().regex(emailPattern, "Please enter a valid email address"),
  phone: z
    .string()
    .refine((val) => val === "" || phonePattern.test(val), "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  anonymous: z.boolean(),
  notes: z.string(),
  agree: z
    .boolean()
    .refine((val) => val === true, "Please confirm before donating"),
});

/**
 * Fold donor details + free-text note into the backend `notes` field so the
 * record keeps context (the `DonationCreate` contract has no name/email/phone
 * fields of its own — those are passed to the payment provider as prefill).
 */
function buildNotes(values: DonationCheckoutData): string | null {
  const parts: string[] = [];
  if (values.notes.trim()) parts.push(values.notes.trim());
  if (values.donorName.trim()) parts.push(`Donor: ${values.donorName.trim()}`);
  if (values.email.trim()) parts.push(`Email: ${values.email.trim()}`);
  if (values.phone.trim()) parts.push(`Phone: ${values.phone.trim()}`);
  if (values.anonymous) parts.push("Anonymous: true");
  return parts.length ? parts.join(". ") : null;
}

function SignInPrompt() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-lg font-semibold">
            Sign in to make a donation
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Donations are linked to your PawGuard account so you can track your
            giving history and download receipts at any time.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/login?next=/donate/payment"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Sign In
            </Link>
            <Link
              href="/register?next=/donate/payment"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Create an Account
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function DonationCheckoutForm({
  campaignId,
  campaignTitle,
}: DonationCheckoutFormProps) {
  const router = useRouter();
  const { status } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const checkoutMutation = useApiMutation({
    mutationFn: (data: DonationCheckoutData) =>
      donationService.initiateCheckout({
        amount: Number.parseFloat(data.amount) || 0,
        currency: "INR",
        donation_type: data.frequency === "monthly" ? "recurring" : "one_time",
        notes: buildNotes(data),
      }),
  });

  const verifyMutation = useApiMutation({
    mutationFn: (data: Parameters<typeof donationService.verifyDonation>[0]) =>
      donationService.verifyDonation(data),
  });

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<DonationCheckoutData>({
    resolver: zodResolver(checkoutSchema) as unknown as Resolver<DonationCheckoutData>,
    mode: "onTouched",
    defaultValues: {
      amount: "",
      frequency: "once",
      donorName: "",
      email: "",
      phone: "",
      anonymous: false,
      notes: "",
      agree: false,
    },
  });

  const watchedAmount = useWatch({ control, name: "amount" }) ?? "";
  const watchedFrequency =
    (useWatch({ control, name: "frequency" }) as DonationFrequency) ?? "once";

  const isSubmitting = checkoutMutation.isPending || verifyMutation.isPending;

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const order = await checkoutMutation.mutateAsync(values);

      const payment = await openRazorpayCheckout({
        key: order.checkout_key,
        amount: Math.round(order.amount * 100),
        currency: order.currency,
        name: "PawGuard",
        description: "Animal welfare donation",
        order_id: order.order_id,
        prefill: {
          name: values.donorName.trim(),
          email: values.email.trim(),
          contact: values.phone.trim() || undefined,
        },
      });

      if (!payment) {
        setSubmitError(
          "Payment was not completed. Your donation is saved as pending — you can try again."
        );
        return;
      }

      const donation = await verifyMutation.mutateAsync({
        donation_id: order.donation_id,
        gateway_order_id: payment.razorpay_order_id,
        gateway_payment_id: payment.razorpay_payment_id,
        gateway_signature: payment.razorpay_signature,
      });

      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.donation.history,
      });

      const params = new URLSearchParams({
        ref: donation.id,
        amount: String(donation.amount),
        frequency: values.frequency,
      });
      if (campaignId) params.set("campaign", campaignId);
      router.push(`/donate/success?${params.toString()}`);
    } catch (error) {
      setSubmitError(
        getErrorMessage(error) ??
          "Something went wrong while processing your donation. Please try again."
      );
    }
  });

  if (status === "loading") {
    return <AuthLoading label="Checking your session…" />;
  }

  if (status === "unauthenticated") {
    return <SignInPrompt />;
  }

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <HandHeart className="size-4 text-emerald-600" aria-hidden="true" />
              Secure Donation
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Make Your Donation
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Your gift provides food, medicine, shelter, and hope to animals
              in need. Payments are processed securely by Razorpay.
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="grid gap-8 lg:grid-cols-[1fr_340px]"
          >
            <div className="space-y-8">
              {submitError && (
                <div
                  className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
                  role="alert"
                >
                  <AlertCircle
                    className="mt-0.5 size-5 shrink-0 text-destructive"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-destructive">{submitError}</p>
                </div>
              )}

              <DonationCard
                presetAmounts={
                  campaignId && campaignTitle ? [] : defaultPresetAmounts
                }
                amount={watchedAmount}
                onAmountChange={(value) =>
                  setValue("amount", value, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                frequency={watchedFrequency}
                onFrequencyChange={(value) => setValue("frequency", value)}
                amountError={errors.amount?.message}
              />

              <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Donor Details
                </h2>
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <FormLabel htmlFor="donorName" required>
                      Full name
                    </FormLabel>
                    <input
                      id="donorName"
                      type="text"
                      placeholder="Jane Doe"
                      autoComplete="name"
                      {...register("donorName")}
                      className={inputClass}
                    />
                    <FieldError message={errors.donorName?.message} />
                  </div>
                  <div>
                    <FormLabel htmlFor="donor-email" required>
                      Email address
                    </FormLabel>
                    <input
                      id="donor-email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      {...register("email")}
                      className={inputClass}
                    />
                    <FieldError message={errors.email?.message} />
                  </div>
                  <div>
                    <FormLabel htmlFor="donor-phone">
                      Phone (optional)
                    </FormLabel>
                    <input
                      id="donor-phone"
                      type="tel"
                      placeholder={siteConfig.contact.phonePlaceholder}
                      autoComplete="tel"
                      {...register("phone")}
                      className={inputClass}
                    />
                    <FieldError message={errors.phone?.message} />
                  </div>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4 sm:mt-6">
                    <input
                      type="checkbox"
                      {...register("anonymous")}
                      className="mt-0.5 size-4 rounded border-input accent-primary"
                    />
                    <span className="text-sm text-muted-foreground">
                      Make my donation{" "}
                      <span className="font-medium text-foreground">
                        anonymous
                      </span>
                      — keep my name off public records.
                    </span>
                  </label>
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Note to PawGuard
                </h2>
                <div className="mt-5">
                  <FormLabel htmlFor="donor-notes">
                    Message (optional)
                  </FormLabel>
                  <textarea
                    id="donor-notes"
                    rows={3}
                    placeholder="Anything you'd like us to know — e.g. a dedication, or how you'd like the funds used..."
                    {...register("notes")}
                    className={textareaClass}
                  />
                  <FieldError message={errors.notes?.message} />
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Payment
                </h2>
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-muted/50 p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                    <Wallet
                      className="size-5 text-emerald-600"
                      aria-hidden="true"
                    />
                  </span>
                  <p className="text-sm text-muted-foreground">
                    After you continue, you&apos;ll complete your donation in a
                    secure Razorpay checkout — cards, UPI, net banking, and
                    wallets are all supported. PawGuard never stores your card
                    details.
                  </p>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4">
                <input
                  type="checkbox"
                  {...register("agree")}
                  className="mt-0.5 size-4 rounded border-input accent-primary"
                />
                <span className="text-sm text-muted-foreground">
                  I confirm the details above are accurate, and I consent to
                  PawGuard processing this donation and sending me a receipt.
                </span>
              </label>
              <FieldError message={errors.agree?.message} />

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 text-base font-semibold text-white transition-all duration-300 hover:bg-emerald-400 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="size-5 animate-spin"
                      aria-hidden="true"
                    />
                    Processing donation...
                  </>
                ) : (
                  <>
                    <Lock className="size-5" aria-hidden="true" />
                    Donate{" "}
                    {watchedAmount
                      ? `₹${watchedAmount}`
                      : ""}
                    {watchedFrequency === "monthly" ? " monthly" : " securely"}
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Payments are PCI-DSS compliant and encrypted. We never store
                your card details.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <DonationSummary
                amount={watchedAmount}
                frequency={watchedFrequency}
                campaignTitle={campaignTitle}
              />
              <p className="mt-4 text-center text-sm text-muted-foreground">
                Already donated?{" "}
                <Link
                  href="/donate/history"
                  className="font-medium text-emerald-600 hover:underline"
                >
                  View your donation history
                </Link>
              </p>
            </aside>
          </form>
        </div>
      </Container>
    </section>
  );
}
