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
  Loader2,
  Lock,
  PawPrint,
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
  MapPlaceholder,
  ReviewGroup,
  inputClass,
} from "@/components/sections/lost-found/form-elements";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiMutation, getErrorMessage, getFieldErrors } from "@/lib/api";
import { lostFoundService } from "@/services/api/lost-found";
import {
  lostFoundAnimalTypeLabels,
  reportLostSteps,
} from "@/constants/lostFound";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { PetCategory } from "@/types";

const reportSchema = z.object({
  petName: z.string().min(1, "Please enter your pet's name"),
  animalType: z.string().min(1, "Please select the animal type"),
  breed: z.string().min(1, "Please enter the breed"),
  color: z.string().min(2, "Please describe your pet's color"),
  microchipId: z.string(),
  lastSeenDate: z.string().min(1, "Please select the last seen date"),
  lastSeenTime: z.string().min(1, "Please select the last seen time"),
  location: z.string().min(3, "Please describe where your pet was last seen"),
  agree: z
    .boolean()
    .refine((val) => val === true, "Please confirm before submitting"),
});

type FormValues = z.infer<typeof reportSchema>;

const stepFields: Record<number, (keyof FormValues)[]> = {
  1: ["petName", "animalType", "breed", "color"],
  2: ["lastSeenDate", "lastSeenTime", "location"],
  3: [],
  4: ["agree"],
};

const animalTypeOptions: { value: PetCategory; label: string }[] = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
  { value: "bird", label: "Bird" },
  { value: "rabbit", label: "Rabbit" },
  { value: "other", label: "Other" },
];

const animalTypeEmojis: Record<PetCategory, string> = {
  dog: "🐶",
  cat: "🐱",
  bird: "🕊️",
  rabbit: "🐰",
  other: "🐾",
};

function SignInPrompt() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-lg font-semibold">
            Sign in to report a lost pet
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Reporting a lost pet requires a PawGuard account so the finder can
            reach you when a match is found.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/login?next=/lost-found/report-lost"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Sign In
            </Link>
            <Link
              href="/register?next=/lost-found/report-lost"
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

export default function ReportLostForm() {
  const router = useRouter();
  const { status } = useAuth();
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const reportMutation = useApiMutation({
    mutationFn: (values: FormValues) =>
      lostFoundService.reportLostPet({
        species: values.animalType as PetCategory,
        pet_name: values.petName.trim(),
        breed: values.breed.trim(),
        color: values.color.trim(),
        microchip_id: values.microchipId.trim() || null,
        location_address: values.location.trim(),
        lost_at: new Date(
          `${values.lastSeenDate}T${values.lastSeenTime}`
        ).toISOString(),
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
  } = useForm<FormValues>({
    resolver: zodResolver(reportSchema) as unknown as Resolver<FormValues>,
    mode: "onTouched",
    defaultValues: {
      petName: "",
      animalType: "",
      breed: "",
      color: "",
      microchipId: "",
      lastSeenDate: "",
      lastSeenTime: "",
      location: "",
      agree: false,
    },
  });

  const watchedAnimalType = useWatch({ control, name: "animalType" }) ?? "";

  const handleNext = async () => {
    const fields = stepFields[step] as FieldPath<FormValues>[];
    const valid = await trigger(fields);
    if (valid) {
      setStep((s) => Math.min(s + 1, reportLostSteps.length));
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
      router.push(`/lost-found/success?ref=${result.id}&kind=lost`);
    } catch (error) {
      const fieldErrors = getFieldErrors(error);
      if (fieldErrors.length > 0) {
        setSubmitError(
          fieldErrors[0]?.msg ?? "Please review your input and try again."
        );
      } else {
        setSubmitError(
          getErrorMessage(error) ??
            "Something went wrong while submitting your report. Please try again."
        );
      }
    }
  });

  const reviewItems = [
    {
      title: "Pet Details",
      step: 1,
      items: [
        { label: "Pet Name", value: getValues("petName") },
        {
          label: "Animal Type",
          value: watchedAnimalType
            ? lostFoundAnimalTypeLabels[watchedAnimalType as PetCategory]
            : "",
        },
        { label: "Breed", value: getValues("breed") },
        { label: "Color / Markings", value: getValues("color") },
        { label: "Microchip ID", value: getValues("microchipId") || "None" },
      ],
    },
    {
      title: "Last Seen Info",
      step: 2,
      items: [
        { label: "Date", value: getValues("lastSeenDate") },
        { label: "Time", value: getValues("lastSeenTime") },
        { label: "Location", value: getValues("location") },
      ],
    },
    {
      title: "Photos",
      step: 3,
      items: [
        {
          label: "Photos",
          value:
            photos.length > 0
              ? `${photos.length} photo${photos.length === 1 ? "" : "s"} added`
              : "None",
        },
      ],
    },
  ];

  if (status === "loading") {
    return <AuthLoading label="Checking your session…" />;
  }

  if (status === "unauthenticated") {
    return <SignInPrompt />;
  }

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <PawPrint className="size-4 text-sky-600" aria-hidden="true" />
              Report a Lost Pet
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Let&apos;s Bring Your Pet Home
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              The sooner you report, the sooner the community can start
              looking. Fill in as much detail as you can.
            </p>
          </div>

          <FormStepper
            steps={reportLostSteps}
            currentStep={step}
            onStepClick={handleStepClick}
            ariaLabel="Lost pet report progress"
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
                <div>
                  <FormLabel htmlFor="petName" required>
                    Pet name
                  </FormLabel>
                  <input
                    id="petName"
                    type="text"
                    placeholder="e.g. Buddy"
                    {...register("petName")}
                    className={inputClass}
                  />
                  <FieldError message={errors.petName?.message} />
                </div>

                <IconRadioGroup
                  legend="What type of animal is your pet?"
                  name="animalType"
                  options={animalTypeOptions.map((option) => ({
                    ...option,
                    emoji: animalTypeEmojis[option.value],
                  }))}
                  field={{
                    value: watchedAnimalType,
                    onChange: (v) =>
                      setValue("animalType", v as PetCategory, {
                        shouldValidate: true,
                        shouldDirty: true,
                      }),
                  }}
                  error={errors.animalType?.message}
                  gridClass="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <FormLabel htmlFor="breed" required>
                      Breed
                    </FormLabel>
                    <input
                      id="breed"
                      type="text"
                      placeholder="e.g. Golden Retriever Mix"
                      {...register("breed")}
                      className={inputClass}
                    />
                    <FieldError message={errors.breed?.message} />
                  </div>
                  <div>
                    <FormLabel htmlFor="color" required>
                      Color / markings
                    </FormLabel>
                    <input
                      id="color"
                      type="text"
                      placeholder="e.g. Golden with white chest patch"
                      {...register("color")}
                      className={inputClass}
                    />
                    <FieldError message={errors.color?.message} />
                  </div>
                </div>

                <div>
                  <FormLabel htmlFor="microchipId">
                    Microchip ID (optional)
                  </FormLabel>
                  <input
                    id="microchipId"
                    type="text"
                    placeholder="e.g. 985141002345678"
                    {...register("microchipId")}
                    className={inputClass}
                  />
                  <FieldError message={errors.microchipId?.message} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <FormLabel htmlFor="lastSeenDate" required>
                      Last seen date
                    </FormLabel>
                    <input
                      id="lastSeenDate"
                      type="date"
                      max={new Date().toISOString().split("T")[0]}
                      {...register("lastSeenDate")}
                      className={inputClass}
                    />
                    <FieldError message={errors.lastSeenDate?.message} />
                  </div>
                  <div>
                    <FormLabel htmlFor="lastSeenTime" required>
                      Last seen time
                    </FormLabel>
                    <input
                      id="lastSeenTime"
                      type="time"
                      {...register("lastSeenTime")}
                      className={inputClass}
                    />
                    <FieldError message={errors.lastSeenTime?.message} />
                  </div>
                </div>

                <div>
                  <FormLabel htmlFor="location" required>
                    Where was your pet last seen?
                  </FormLabel>
                  <input
                    id="location"
                    type="text"
                    placeholder="Street name, neighborhood, park, nearby store..."
                    {...register("location")}
                    className={inputClass}
                  />
                  <FieldError message={errors.location?.message} />
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium">Map preview</p>
                  <MapPlaceholder
                    label="Map placeholder showing where the pet was last seen"
                    description="The live map will display once your report is published."
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <p className="mb-2 text-sm font-medium">
                    Photos of your pet{" "}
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
                    knowledge, and I consent to PawGuard publishing this report
                    and contacting me.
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

              {step < reportLostSteps.length ? (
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
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-sky-600 px-7 text-sm font-semibold text-white transition-all duration-300 hover:bg-sky-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60"
                >
                  {reportMutation.isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Submitting report...
                    </>
                  ) : (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      Submit Lost Pet Report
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
