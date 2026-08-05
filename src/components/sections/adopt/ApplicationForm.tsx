"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, Loader2, AlertCircle, CheckCircle2, Lock, PawPrint } from "lucide-react";
import Container from "@/components/layout/container";
import FormStepper from "@/components/shared/FormStepper";
import ErrorState from "@/components/shared/ErrorState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiMutation, useApiErrorMessage, getErrorMessage } from "@/lib/api";
import { adoptionService } from "@/services/api/adoption";
import { dogProfileToPet } from "@/services/api/adoption/mapper";
import {
  applicationSteps,
  residentialStatusOptions,
  yesNoOptions,
} from "@/constants/adoption";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { AdoptionApplicationData } from "@/types";

interface ApplicationFormProps {
  petId?: string;
}

const householdCountPattern = /^[1-9]\d*$/;

const applicationSchema = z.object({
  residentialStatus: z
    .string()
    .min(1, "Please select your residential status"),
  householdMembersCount: z
    .string()
    .regex(householdCountPattern, "Please enter the number of people in your household"),
  hasYardFence: z.string().min(1, "Please select an option"),
  hasLandlordApproval: z.string().min(1, "Please select an option"),
  petCareExperience: z.string().max(2000, "Please keep this under 2000 characters"),
  existingPetsMedicalDetails: z.string().max(2000, "Please keep this under 2000 characters"),
  agree: z
    .boolean()
    .refine((val) => val === true, "Please confirm before submitting"),
});

const stepFields: Record<number, (keyof AdoptionApplicationData)[]> = {
  1: ["residentialStatus", "householdMembersCount", "hasYardFence", "hasLandlordApproval"],
  2: ["petCareExperience", "existingPetsMedicalDetails"],
  3: ["agree"],
};

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

const textareaClass =
  "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-sm text-destructive" role="alert">
      {message}
    </p>
  );
}

function FormLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
      {children}
    </label>
  );
}

function RadioGroup({
  legend,
  name,
  options,
  value,
  onChange,
  error,
}: {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-medium">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option}
            className={cn(
              "flex cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-medium transition-colors",
              value === option
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/40"
            )}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={cn(
                "flex size-4 shrink-0 items-center justify-center rounded-full border-2",
                value === option ? "border-primary" : "border-border"
              )}
            >
              {value === option && (
                <span className="size-2 rounded-full bg-primary" />
              )}
            </span>
            {option}
          </label>
        ))}
      </div>
      {error && <FieldError message={error} />}
    </fieldset>
  );
}

function ReviewGroup({
  title,
  step,
  items,
  onEdit,
}: {
  title: string;
  step: number;
  items: { label: string; value: string }[];
  onEdit: (step: number) => void;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 md:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="rounded text-sm font-medium text-primary transition-colors hover:text-primary/70 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Edit
        </button>
      </div>
      <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col">
            <dt className="text-xs text-muted-foreground">{item.label}</dt>
            <dd className="mt-0.5 text-sm font-medium">
              {item.value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function SignInPrompt({ petId }: { petId?: string }) {
  const next = petId
    ? `/adoption/application?petId=${encodeURIComponent(petId)}`
    : "/adoption";
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-lg font-semibold">Sign in to apply for adoption</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Adoption applications require a PawGuard account so our team can reach
        you with next steps.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className={cn(buttonVariants({ variant: "default", size: "lg" }), "h-11 px-7")}
        >
          Sign In
        </Link>
        <Link
          href={`/register?next=${encodeURIComponent(next)}`}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-7")}
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}

export default function ApplicationForm({ petId }: ApplicationFormProps) {
  const router = useRouter();
  const { status } = useAuth();
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const petQuery = useApiQuery({
    queryKey: ["adoption", "dogs", petId] as const,
    queryFn: () => adoptionService.getDog(petId!),
    enabled: status === "authenticated" && Boolean(petId),
    select: dogProfileToPet,
  });
  const petError = useApiErrorMessage(petQuery.error);

  const applicationMutation = useApiMutation({
    mutationFn: (data: AdoptionApplicationData) => {
      if (!petId) {
        throw new Error("A pet must be selected before applying.");
      }
      return adoptionService.submitApplication({
        dog_id: petId,
        residential_status: data.residentialStatus,
        has_landlord_approval: data.hasLandlordApproval === "Yes",
        has_yard_fence: data.hasYardFence === "Yes",
        household_members_count: Number(data.householdMembersCount),
        pet_care_experience: data.petCareExperience.trim() || null,
        existing_pets_medical_details: data.existingPetsMedicalDetails.trim() || null,
      });
    },
  });

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<AdoptionApplicationData>({
    resolver: zodResolver(applicationSchema),
    mode: "onTouched",
    defaultValues: {
      residentialStatus: "",
      householdMembersCount: "",
      hasYardFence: "",
      hasLandlordApproval: "",
      petCareExperience: "",
      existingPetsMedicalDetails: "",
      agree: false,
    },
  });

  const handleNext = async () => {
    const fields = stepFields[step] as FieldPath<AdoptionApplicationData>[];
    const valid = await trigger(fields);
    if (valid) {
      setStep((s) => Math.min(s + 1, applicationSteps.length));
    }
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleStepClick = (targetStep: number) => {
    setStep(targetStep);
  };

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const result = await applicationMutation.mutateAsync(values);
      router.push(
        `/adoption/application/success?ref=${encodeURIComponent(result.id)}`
      );
    } catch (error) {
      setSubmitError(
        getErrorMessage(error) ??
          "Something went wrong while submitting your application. Please try again."
      );
    }
  });

  const reviewData: { title: string; step: number; items: { label: string; value: string }[] }[] = [
    {
      title: "Home & Household",
      step: 1,
      items: [
        { label: "Residential Status", value: getValues("residentialStatus") },
        {
          label: "Household Members",
          value: `${getValues("householdMembersCount")} person(s)`,
        },
        { label: "Has Yard & Fence", value: getValues("hasYardFence") },
        { label: "Landlord Approval", value: getValues("hasLandlordApproval") },
      ],
    },
    {
      title: "Pet Experience",
      step: 2,
      items: [
        {
          label: "Pet Care Experience",
          value: getValues("petCareExperience") || "—",
        },
        {
          label: "Existing Pets / Medical Details",
          value: getValues("existingPetsMedicalDetails") || "—",
        },
      ],
    },
  ];

  if (status === "unauthenticated") {
    return (
      <section className="py-10 md:py-14">
        <Container>
          <SignInPrompt petId={petId} />
        </Container>
      </section>
    );
  }

  const isApplyingForPet = Boolean(petId);
  const pet = petQuery.data;
  const petLoadFailed = petId && !petQuery.isPending && (petQuery.error || !pet);

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              🐾 Adoption Application
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Apply to Adopt
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Tell us a little about your home and pet experience so our team
              can find the perfect match.
            </p>
          </div>

          <div className="mb-8 rounded-2xl border bg-card p-6 shadow-sm">
            <FormStepper
              steps={applicationSteps}
              currentStep={step}
              onStepClick={handleStepClick}
              ariaLabel="Application progress"
            />
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-2xl border bg-card p-6 shadow-sm md:p-8"
          >
            {isApplyingForPet && petLoadFailed && (
              <div className="mb-6">
                <ErrorState
                  message={
                    petQuery.error?.isForbidden === true
                      ? "Your account doesn't have permission to view this pet. Please contact PawGuard support."
                      : petError ?? "We couldn't load this pet. You can still apply without it."
                  }
                  onRetry={() => void petQuery.refetch()}
                />
              </div>
            )}

            {isApplyingForPet && pet && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <PawPrint className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm">
                  You are applying for{" "}
                  <span className="font-semibold">{pet.name}</span>.
                  Our team will prioritize your application for this pet.
                </p>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold">Home & Household</h2>
                <div>
                  <FormLabel htmlFor="residentialStatus">
                    What is your residential status?
                  </FormLabel>
                  <select
                    id="residentialStatus"
                    {...register("residentialStatus")}
                    className={inputClass}
                  >
                    <option value="">Select...</option>
                    {residentialStatusOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.residentialStatus?.message} />
                </div>

                <div>
                  <FormLabel htmlFor="householdMembersCount">
                    How many people live in your household?
                  </FormLabel>
                  <input
                    id="householdMembersCount"
                    {...register("householdMembersCount")}
                    placeholder="e.g. 2"
                    inputMode="numeric"
                    className={inputClass}
                  />
                  <FieldError message={errors.householdMembersCount?.message} />
                </div>

                <RadioGroup
                  legend="Do you have a yard with a secure fence?"
                  name="hasYardFence"
                  options={yesNoOptions}
                  value={getValues("hasYardFence")}
                  onChange={(v) =>
                    setValue("hasYardFence", v, { shouldValidate: true })
                  }
                  error={errors.hasYardFence?.message}
                />

                <RadioGroup
                  legend="If renting, do you have your landlord's approval to have a pet?"
                  name="hasLandlordApproval"
                  options={yesNoOptions}
                  value={getValues("hasLandlordApproval")}
                  onChange={(v) =>
                    setValue("hasLandlordApproval", v, { shouldValidate: true })
                  }
                  error={errors.hasLandlordApproval?.message}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold">Pet Experience</h2>

                <div>
                  <FormLabel htmlFor="petCareExperience">
                    Tell us about your pet care experience (optional)
                  </FormLabel>
                  <textarea
                    id="petCareExperience"
                    {...register("petCareExperience")}
                    placeholder="Share any experience caring for dogs, previous pets, volunteering, etc..."
                    className={cn(textareaClass, "min-h-28")}
                  />
                  <FieldError message={errors.petCareExperience?.message} />
                </div>

                <div>
                  <FormLabel htmlFor="existingPetsMedicalDetails">
                    Details about existing pets or medical care (optional)
                  </FormLabel>
                  <textarea
                    id="existingPetsMedicalDetails"
                    {...register("existingPetsMedicalDetails")}
                    placeholder="Let us know about any current pets, their health needs, or vet care..."
                    className={cn(textareaClass, "min-h-28")}
                  />
                  <FieldError message={errors.existingPetsMedicalDetails?.message} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold">Review & Submit</h2>
                <p className="text-sm text-muted-foreground">
                  Please review the details below before submitting. You can
                  edit any section using the Edit buttons.
                </p>
                <div className="space-y-4">
                  {reviewData.map((group) => (
                    <ReviewGroup
                      key={group.title}
                      title={group.title}
                      step={group.step}
                      items={group.items}
                      onEdit={handleStepClick}
                    />
                  ))}
                </div>

                <div className="rounded-xl border bg-muted/40 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Once submitted, our adoption team will review your
                      application and reach out within{" "}
                      <span className="font-medium text-foreground">
                        2&ndash;5 business days
                      </span>{" "}
                      with next steps.
                    </p>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    {...register("agree")}
                    className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary"
                  />
                  <span className="text-sm text-muted-foreground">
                    I confirm that the information provided is accurate, and I
                    agree to PawGuard&apos;s adoption policies and post-adoption
                    follow-up procedures.
                  </span>
                </label>
                <FieldError message={errors.agree?.message} />

                {submitError && (
                  <div
                    className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
                    role="alert"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {submitError}
                  </div>
                )}
              </div>
            )}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1 || applicationMutation.isPending}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 text-sm font-semibold transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </button>

              {step < applicationSteps.length ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Continue
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={applicationMutation.isPending || !petId}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80 disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {applicationMutation.isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
