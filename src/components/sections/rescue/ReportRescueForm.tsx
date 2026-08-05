"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useForm,
  useWatch,
  type FieldPath,
  type Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  HeartPulse,
  Loader2,
  Lock,
  MapPin,
  MoreHorizontal,
  PackageX,
  PhoneCall,
  Siren,
} from "lucide-react";
import Container from "@/components/layout/container";
import FormStepper from "@/components/shared/FormStepper";
import { AuthLoading } from "@/components/auth/guards";
import PhotoUpload, {
  type UploadedPhoto,
} from "@/components/shared/PhotoUpload";
import {
  FieldError,
  FormLabel,
  IconRadioGroup,
  ReviewGroup,
  inputClass,
  textareaClass,
} from "@/components/ui/form-elements";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiMutation, getErrorMessage } from "@/lib/api";
import { rescueService } from "@/services/api/rescue";
import {
  conditionLabels,
  numberOfAnimalsOptions,
  priorityLabels,
  rescueAnimalTypeLabels,
  rescueConditionOptions,
  rescuePriorityOptions,
  reportSteps,
} from "@/constants/rescue";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { PetCategory, RescueCondition, RescuePriority } from "@/types";
import type { RescueReportData } from "@/types";
import { siteConfig } from "@/config/site";

interface ReportRescueFormProps {
  initialAnimalType?: string;
}

const phonePattern = /^[+\d][\d\s().-]{7,16}$/;

const reportSchema = z.object({
  condition: z.string().min(1, "Please select the animal's condition"),
  animalType: z.string().min(1, "Please select the animal type"),
  breed: z.string(),
  numberOfAnimals: z.string().min(1, "Please select the number of animals"),
  location: z.string().min(3, "Please describe where the animal is"),
  landmark: z.string(),
  description: z
    .string()
    .min(20, "Please describe what you saw (at least 20 characters)"),
  emergencyPriority: z.string().min(1, "Please select an emergency level"),
  additionalNotes: z.string(),
  reporterName: z.string().min(2, "Please enter your name"),
  contactNumber: z
    .string()
    .regex(phonePattern, "Please enter a valid phone number"),
  agree: z
    .boolean()
    .refine((val) => val === true, "Please confirm before submitting"),
});

const stepFields: Record<number, (keyof RescueReportData)[]> = {
  1: ["condition", "numberOfAnimals", "description"],
  2: ["animalType", "breed"],
  3: ["location", "landmark"],
  4: ["emergencyPriority", "additionalNotes"],
  5: ["reporterName", "contactNumber"],
  6: ["agree"],
};

const conditionIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  HeartPulse,
  Lock,
  PackageX,
  MapPin,
  MoreHorizontal,
};

const animalTypeEmojis: Record<PetCategory, string> = {
  dog: "🐶",
  cat: "🐱",
  bird: "🕊️",
  rabbit: "🐰",
  other: "🐾",
};

const animalTypeOptions: { value: PetCategory; label: string }[] = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
  { value: "bird", label: "Bird" },
  { value: "rabbit", label: "Rabbit" },
  { value: "other", label: "Other" },
];

function MapPlaceholder() {
  return (
    <div
      className="relative flex h-48 flex-col items-center justify-center overflow-hidden rounded-xl border bg-gray-50 text-center"
      role="img"
      aria-label="Map placeholder showing the reported rescue location"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.06),transparent_60%)]"
      />
      <span className="relative flex size-11 items-center justify-center rounded-full bg-red-100 shadow-md">
        <MapPin className="size-5 text-red-600" aria-hidden="true" />
      </span>
      <p className="relative mt-3 text-sm font-medium">
        Interactive map preview
      </p>
      <p className="relative mt-1 max-w-xs px-4 text-xs text-muted-foreground">
        The live map will display once the report is submitted and a responder
        is assigned.
      </p>
    </div>
  );
}

/** Best-effort ETA shown on the success page, based on the chosen priority. */
function estimatedResponseMinutes(priority: string): number {
  switch (priority) {
    case "critical":
      return 15;
    case "high":
      return 30;
    case "medium":
      return 60;
    default:
      return 240;
  }
}

/**
 * The backend stores report context in free-text fields. The form's animal
 * type, breed, situation description, and extra notes are folded into
 * `behavioral_indicators` so no report detail is lost.
 */
function buildBehavioralIndicators(values: RescueReportData): string | null {
  const parts: string[] = [];
  if (values.animalType) {
    parts.push(`Animal: ${rescueAnimalTypeLabels[values.animalType as PetCategory]}`);
  }
  if (values.breed.trim()) parts.push(`Breed: ${values.breed.trim()}`);
  if (values.description.trim()) parts.push(values.description.trim());
  if (values.additionalNotes.trim()) {
    parts.push(`Additional notes: ${values.additionalNotes.trim()}`);
  }
  return parts.length ? parts.join(". ") : null;
}

function SignInPrompt({ animalType }: { animalType?: string }) {
  const next = animalType
    ? `/rescue/report?animalType=${encodeURIComponent(animalType)}`
    : "/rescue/report";
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-lg font-semibold">
            Sign in to report a rescue
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Reporting a rescue requires a PawGuard account so our dispatch team
            can reach you with next steps and coordinate responders.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`/login?next=${encodeURIComponent(next)}`}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Sign In
            </Link>
            <Link
              href={`/register?next=${encodeURIComponent(next)}`}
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

export default function ReportRescueForm({
  initialAnimalType,
}: ReportRescueFormProps) {
  const router = useRouter();
  const { status } = useAuth();
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const reportMutation = useApiMutation({
    mutationFn: (data: RescueReportData) =>
      rescueService.reportCase({
        reporter_name: data.reporterName.trim(),
        reporter_phone: data.contactNumber.trim(),
        is_anonymous: false,
        location_address: data.location.trim(),
        location_landmark: data.landmark.trim() || null,
        animal_count: Math.max(
          1,
          Number.parseInt(data.numberOfAnimals, 10) || 1
        ),
        physical_condition:
          conditionLabels[data.condition as RescueCondition],
        behavioral_indicators: buildBehavioralIndicators(data),
      }),
  });

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    getValues,
    control,
    formState: { errors },
  } = useForm<RescueReportData>({
    resolver: zodResolver(reportSchema) as unknown as Resolver<RescueReportData>,
    mode: "onTouched",
    defaultValues: {
      condition: "",
      animalType: (initialAnimalType as PetCategory) || "",
      breed: "",
      numberOfAnimals: "",
      location: "",
      landmark: "",
      description: "",
      emergencyPriority: "",
      additionalNotes: "",
      reporterName: "",
      contactNumber: "",
      agree: false,
    },
  });

  const watchedCondition = useWatch({ control, name: "condition" }) ?? "";
  const watchedPriority = useWatch({ control, name: "emergencyPriority" }) ?? "";

  const handleNext = async () => {
    const fields = stepFields[step] as FieldPath<RescueReportData>[];
    const valid = await trigger(fields);
    if (valid) {
      setStep((s) => Math.min(s + 1, reportSteps.length));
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
      const result = await reportMutation.mutateAsync(values);
      router.push(
        `/rescue/success?ref=${encodeURIComponent(
          result.ticket_number
        )}&eta=${estimatedResponseMinutes(values.emergencyPriority)}`
      );
    } catch (error) {
      setSubmitError(
        getErrorMessage(error) ??
          "Something went wrong while submitting your report. Please try again."
      );
    }
  });

  const conditionOptions = rescueConditionOptions.map((option) => {
    const Icon = conditionIconMap[option.icon];
    return {
      value: option.value as RescueCondition,
      label: option.label,
      description: option.description,
      icon: Icon ? <Icon className="size-5" /> : undefined,
    };
  });

  const priorityOptions = rescuePriorityOptions.map((option) => ({
    value: option.value as RescuePriority,
    label: option.label,
    description: option.description,
    emoji:
      option.value === "critical"
        ? "🚨"
        : option.value === "high"
          ? "🔥"
          : option.value === "medium"
            ? "⚠️"
            : "✅",
  }));

  const reviewItems = [
    {
      title: "Incident Details",
      step: 1,
      items: [
        {
          label: "Condition",
          value: watchedCondition ? conditionLabels[watchedCondition as RescueCondition] : "",
        },
        {
          label: "Number of Animals",
          value: getValues("numberOfAnimals"),
        },
        { label: "Description", value: getValues("description") },
      ],
    },
    {
      title: "Animal Details",
      step: 2,
      items: [
        {
          label: "Animal Type",
          value: getValues("animalType")
            ? rescueAnimalTypeLabels[getValues("animalType") as PetCategory]
            : "",
        },
        { label: "Breed", value: getValues("breed") },
      ],
    },
    {
      title: "Location & Photos",
      step: 3,
      items: [
        { label: "Location", value: getValues("location") },
        { label: "Landmark", value: getValues("landmark") },
        {
          label: "Photos",
          value: photos.length > 0 ? `${photos.length} photo${photos.length === 1 ? "" : "s"} added` : "None",
        },
      ],
    },
    {
      title: "Emergency Level",
      step: 4,
      items: [
        {
          label: "Priority",
          value: watchedPriority ? priorityLabels[watchedPriority as RescuePriority] : "",
        },
        { label: "Additional Notes", value: getValues("additionalNotes") },
      ],
    },
    {
      title: "Reporter Details",
      step: 5,
      items: [
        { label: "Name", value: getValues("reporterName") },
        { label: "Contact Number", value: getValues("contactNumber") },
      ],
    },
  ];

  if (status === "loading") {
    return <AuthLoading label="Checking your session…" />;
  }

  if (status === "unauthenticated") {
    return <SignInPrompt animalType={initialAnimalType} />;
  }

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <Siren className="size-4 text-red-600" aria-hidden="true" />
              Report a Rescue
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Describe What You See
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Every detail you share helps our responders prepare. In an
              immediate emergency, call our 24/7 hotline instead.
            </p>
          </div>

          <FormStepper
            steps={reportSteps}
            currentStep={step}
            onStepClick={handleStepClick}
            ariaLabel="Rescue report progress"
          />

          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-10 space-y-8 rounded-2xl border bg-card p-6 shadow-sm md:p-10"
          >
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

            {step === 1 && (
              <div className="space-y-8">
                <IconRadioGroup
                  legend="What is the animal's condition?"
                  name="condition"
                  options={conditionOptions}
                  field={{
                    value: watchedCondition,
                    onChange: (v) => setValue("condition", v as RescueCondition, {
                      shouldValidate: true,
                      shouldDirty: true,
                    }),
                  }}
                  error={errors.condition?.message}
                  gridClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                />

                <div>
                  <FormLabel htmlFor="numberOfAnimals" required>
                    How many animals are involved?
                  </FormLabel>
                  <select
                    id="numberOfAnimals"
                    {...register("numberOfAnimals")}
                    className={cn(
                      inputClass,
                      !getValues("numberOfAnimals") && "text-muted-foreground"
                    )}
                  >
                    <option value="">Select an option</option>
                    {numberOfAnimalsOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.numberOfAnimals?.message} />
                </div>

                <div>
                  <FormLabel htmlFor="description" required>
                    Describe the situation
                  </FormLabel>
                  <textarea
                    id="description"
                    rows={4}
                    placeholder="Tell us what you see — the animal's condition, surroundings, and anything else that helps responders prepare..."
                    {...register("description")}
                    className={textareaClass}
                  />
                  <FieldError message={errors.description?.message} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <IconRadioGroup
                  legend="What type of animal is it?"
                  name="animalType"
                  options={animalTypeOptions.map((option) => ({
                    ...option,
                    emoji: animalTypeEmojis[option.value],
                  }))}
                  field={{
                    value: getValues("animalType"),
                    onChange: (v) =>
                      setValue("animalType", v as PetCategory, {
                        shouldValidate: true,
                        shouldDirty: true,
                      }),
                  }}
                  error={errors.animalType?.message}
                  gridClass="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                />

                <div>
                  <FormLabel htmlFor="breed">Breed (optional)</FormLabel>
                  <input
                    id="breed"
                    type="text"
                    placeholder="e.g. Golden Retriever Mix"
                    {...register("breed")}
                    className={inputClass}
                  />
                  <FieldError message={errors.breed?.message} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <FormLabel htmlFor="location" required>
                    Where is the animal located?
                  </FormLabel>
                  <textarea
                    id="location"
                    rows={2}
                    placeholder="Street name, neighborhood, nearby store or building..."
                    {...register("location")}
                    className={textareaClass}
                  />
                  <FieldError message={errors.location?.message} />
                </div>

                <div>
                  <FormLabel htmlFor="landmark">
                    Landmark or entrance (optional)
                  </FormLabel>
                  <input
                    id="landmark"
                    type="text"
                    placeholder="e.g. Behind the dumpster, second entrance"
                    {...register("landmark")}
                    className={inputClass}
                  />
                  <FieldError message={errors.landmark?.message} />
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium">Map preview</p>
                  <MapPlaceholder />
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium">
                    Photos of the animal{" "}
                    <span className="text-muted-foreground">
                      (optional, up to 5 — local preview)
                    </span>
                  </p>
                  <PhotoUpload photos={photos} onChange={setPhotos} />
                  <p className="mt-2 text-xs text-muted-foreground">
                    Photos are kept as a local preview for your reference.
                  </p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <IconRadioGroup
                  legend="How urgent is this rescue?"
                  name="emergencyPriority"
                  options={priorityOptions}
                  field={{
                    value: watchedPriority,
                    onChange: (v) =>
                      setValue("emergencyPriority", v as RescuePriority, {
                        shouldValidate: true,
                        shouldDirty: true,
                      }),
                  }}
                  error={errors.emergencyPriority?.message}
                  gridClass="grid-cols-1 sm:grid-cols-2"
                />

                <div>
                  <FormLabel htmlFor="additionalNotes">
                    Additional notes (optional)
                  </FormLabel>
                  <textarea
                    id="additionalNotes"
                    rows={4}
                    placeholder="Anything else responders should know — animal behavior, hazards, access notes..."
                    {...register("additionalNotes")}
                    className={textareaClass}
                  />
                  <FieldError message={errors.additionalNotes?.message} />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-8">
                <div>
                  <FormLabel htmlFor="reporterName" required>
                    Your name
                  </FormLabel>
                  <input
                    id="reporterName"
                    type="text"
                    placeholder="Full name"
                    {...register("reporterName")}
                    className={inputClass}
                  />
                  <FieldError message={errors.reporterName?.message} />
                </div>

                <div>
                  <FormLabel htmlFor="contactNumber" required>
                    Contact number
                  </FormLabel>
                  <input
                    id="contactNumber"
                    type="tel"
                    placeholder={siteConfig.contact.phonePlaceholder}
                    {...register("contactNumber")}
                    className={inputClass}
                  />
                  <FieldError message={errors.contactNumber?.message} />
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <PhoneCall className="size-3.5" aria-hidden="true" />
                    Responders may call to coordinate the rescue.
                  </p>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-8">
                <div className="space-y-6">
                  {reviewItems.map((group) => (
                    <ReviewGroup
                      key={group.title}
                      title={group.title}
                      step={group.step}
                      items={group.items}
                      onEdit={handleStepClick}
                    />
                  ))}
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4">
                  <input
                    type="checkbox"
                    {...register("agree")}
                    className="mt-0.5 size-4 rounded border-input accent-primary"
                  />
                  <span className="text-sm text-muted-foreground">
                    I confirm the details above are accurate to the best of my
                    knowledge, and I consent to PawGuard contacting me about
                    this rescue.
                  </span>
                </label>
                <FieldError message={errors.agree?.message} />
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className={cn(
                  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-input bg-background px-6 text-sm font-medium transition-colors",
                  "hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  "disabled:pointer-events-none disabled:opacity-50"
                )}
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </button>

              {step < reportSteps.length ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/80 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Continue
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={reportMutation.isPending}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-red-600 px-7 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60"
                >
                  {reportMutation.isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Submitting report...
                    </>
                  ) : (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      Submit Rescue Report
                    </>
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
