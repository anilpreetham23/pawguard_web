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
  Clock,
  HeartHandshake,
  Loader2,
  Lock,
  PhoneCall,
  ShieldAlert,
} from "lucide-react";
import Container from "@/components/layout/container";
import FormStepper from "@/components/shared/FormStepper";
import {
  CheckboxGroup,
  FieldError,
  FormLabel,
  IconRadioGroup,
  ReviewGroup,
  inputClass,
  textareaClass,
} from "@/components/sections/community/form-elements";
import { AuthLoading } from "@/components/auth/guards";
import { useAuth } from "@/lib/auth/auth-context";
import { getErrorMessage, useApiMutation } from "@/lib/api";
import type { VolunteerProfileCreate } from "@/lib/api";
import { communityService } from "@/services/api/community";
import {
  volunteerAvailabilityOptions,
  volunteerHoursOptions,
  volunteerInterestsOptions,
  volunteerSkillsOptions,
  volunteerSteps,
} from "@/constants/community";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { VolunteerFormData } from "@/types";
import { siteConfig } from "@/config/site";

const phonePattern = /^[+\d][\d\s().-]{7,16}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const volunteerSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().regex(emailPattern, "Please enter a valid email address"),
  phone: z
    .string()
    .regex(phonePattern, "Please enter a valid phone number"),
  city: z.string().min(2, "Please enter your city"),
  skills: z
    .array(z.string())
    .min(1, "Please select at least one skill"),
  availabilityDays: z
    .array(z.string())
    .min(1, "Please select at least one day"),
  availabilityStartTime: z.string().min(1, "Please select a start time"),
  availabilityEndTime: z.string().min(1, "Please select an end time"),
  hoursPerWeek: z.string().min(1, "Please select your availability"),
  interests: z
    .array(z.string())
    .min(1, "Please select at least one interest"),
  emergencyName: z.string().min(2, "Please enter an emergency contact name"),
  emergencyPhone: z
    .string()
    .regex(phonePattern, "Please enter a valid phone number"),
  emergencyRelation: z.string().min(2, "Please enter their relationship to you"),
  experience: z.string(),
  ageConfirmed: z
    .boolean()
    .refine((val) => val === true, "Please confirm you are at least 16"),
  agree: z
    .boolean()
    .refine((val) => val === true, "Please confirm before submitting"),
});

const stepFields: Record<number, (keyof VolunteerFormData)[]> = {
  1: ["fullName", "email", "phone", "city"],
  2: ["skills"],
  3: ["availabilityDays", "availabilityStartTime", "availabilityEndTime", "hoursPerWeek"],
  4: ["interests"],
  5: ["emergencyName", "emergencyPhone", "emergencyRelation"],
  6: ["experience"],
  7: ["ageConfirmed", "agree"],
};

/**
 * Fold the rich multi-step form data into the lean backend
 * `VolunteerProfileCreate` contract (skills/availability are free-text).
 */
function buildVolunteerPayload(
  values: VolunteerFormData
): VolunteerProfileCreate {
  const availability = [
    values.availabilityDays.join(", "),
    `${values.availabilityStartTime} – ${values.availabilityEndTime}`,
    values.hoursPerWeek,
  ]
    .filter(Boolean)
    .join(" · ");
  const notes = [
    values.city ? `Area: ${values.city}` : "",
    values.interests.length > 0
      ? `Interests: ${values.interests.join(", ")}`
      : "",
    values.emergencyRelation
      ? `Emergency relation: ${values.emergencyRelation}`
      : "",
  ]
    .filter(Boolean)
    .join(". ");
  return {
    emergency_contact_name: values.emergencyName,
    emergency_contact_phone: values.emergencyPhone,
    skills: values.skills.join(", ") || null,
    availability: availability || null,
    notes: notes || null,
    animal_handling_experience: values.experience || null,
  };
}

function VolunteerSignInPrompt() {
  return (
    <section id="apply" className="scroll-mt-24 bg-gray-50 py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted">
              <Lock
                className="size-7 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
            <h2 className="mt-5 text-lg font-semibold">
              Sign in to apply as a volunteer
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Volunteer applications are linked to your PawGuard account so our
              coordinator can follow up and track your application.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login?next=/community/volunteer"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-11 px-7"
                )}
              >
                Sign In
              </Link>
              <Link
                href="/register?next=/community/volunteer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 px-7"
                )}
              >
                Create an Account
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function VolunteerForm() {
  const router = useRouter();
  const { status } = useAuth();
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const applyMutation = useApiMutation({
    mutationFn: (data: VolunteerProfileCreate) =>
      communityService.applyVolunteer(data),
  });

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    getValues,
    control,
    formState: { errors },
  } = useForm<VolunteerFormData>({
    resolver: zodResolver(volunteerSchema) as unknown as Resolver<VolunteerFormData>,
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      skills: [],
      availabilityDays: [],
      availabilityStartTime: "",
      availabilityEndTime: "",
      hoursPerWeek: "",
      interests: [],
      emergencyName: "",
      emergencyPhone: "",
      emergencyRelation: "",
      experience: "",
      ageConfirmed: false,
      agree: false,
    },
  });

  const watchedSkills = useWatch({ control, name: "skills" }) ?? [];
  const watchedDays = useWatch({ control, name: "availabilityDays" }) ?? [];
  const watchedHours = useWatch({ control, name: "hoursPerWeek" }) ?? "";
  const watchedInterests = useWatch({ control, name: "interests" }) ?? [];

  const handleNext = async () => {
    const fields = stepFields[step] as FieldPath<VolunteerFormData>[];
    const valid = await trigger(fields);
    if (valid) {
      setStep((s) => Math.min(s + 1, volunteerSteps.length));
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
      const profile = await applyMutation.mutateAsync(
        buildVolunteerPayload(values)
      );
      router.push(`/community/success?ref=${profile.id}`);
    } catch (error) {
      setSubmitError(
        getErrorMessage(
          error,
          "Something went wrong while submitting your application. Please try again."
        )
      );
    }
  });

  const toggleArrayValue = (
    field: "skills" | "availabilityDays" | "interests",
    value: string
  ) => {
    const current = getValues(field);
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, next, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const reviewItems = [
    {
      title: "Personal Info",
      step: 1,
      items: [
        { label: "Full name", value: getValues("fullName") },
        { label: "Email", value: getValues("email") },
        { label: "Phone", value: getValues("phone") },
        { label: "City", value: getValues("city") },
      ],
    },
    {
      title: "Skills",
      step: 2,
      items: [
        {
          label: "Skills",
          value:
            watchedSkills.length > 0 ? watchedSkills.join(", ") : "None",
        },
      ],
    },
    {
      title: "Availability",
      step: 3,
      items: [
        {
          label: "Days",
          value: watchedDays.length > 0 ? watchedDays.join(", ") : "None",
        },
        {
          label: "Time",
          value:
            getValues("availabilityStartTime") && getValues("availabilityEndTime")
              ? `${getValues("availabilityStartTime")} – ${getValues("availabilityEndTime")}`
              : "—",
        },
        { label: "Hours", value: watchedHours },
      ],
    },
    {
      title: "Interests",
      step: 4,
      items: [
        {
          label: "Areas of interest",
          value:
            watchedInterests.length > 0
              ? watchedInterests.join(", ")
              : "None",
        },
      ],
    },
    {
      title: "Emergency Contact",
      step: 5,
      items: [
        { label: "Name", value: getValues("emergencyName") },
        { label: "Phone", value: getValues("emergencyPhone") },
        { label: "Relationship", value: getValues("emergencyRelation") },
      ],
    },
  ];

  if (status === "loading") {
    return <AuthLoading label="Checking your session…" />;
  }

  if (status === "unauthenticated") {
    return <VolunteerSignInPrompt />;
  }

  return (
    <section id="apply" className="scroll-mt-24 bg-gray-50 py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <HeartHandshake className="size-4 text-violet-600" aria-hidden="true" />
              Volunteer Application
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Tell Us About Yourself
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              It takes about 5 minutes. We&apos;ll match you with a role based
              on your skills, availability, and interests.
            </p>
          </div>

          <FormStepper
            steps={volunteerSteps}
            currentStep={step}
            onStepClick={handleStepClick}
            ariaLabel="Volunteer application progress"
            accent="violet"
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
                  <FormLabel htmlFor="fullName" required>
                    Full name
                  </FormLabel>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Full name"
                    {...register("fullName")}
                    className={inputClass}
                  />
                  <FieldError message={errors.fullName?.message} />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <FormLabel htmlFor="email" required>
                      Email address
                    </FormLabel>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                      className={inputClass}
                    />
                    <FieldError message={errors.email?.message} />
                  </div>
                  <div>
                    <FormLabel htmlFor="phone" required>
                      Phone number
                    </FormLabel>
                    <input
                      id="phone"
                      type="tel"
                      placeholder={siteConfig.contact.phonePlaceholder}
                      {...register("phone")}
                      className={inputClass}
                    />
                    <FieldError message={errors.phone?.message} />
                  </div>
                </div>

                <div>
                  <FormLabel htmlFor="city" required>
                    City / area
                  </FormLabel>
                  <input
                    id="city"
                    type="text"
                    placeholder="e.g. Greenfield"
                    {...register("city")}
                    className={inputClass}
                  />
                  <FieldError message={errors.city?.message} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <CheckboxGroup
                  legend="What skills can you bring?"
                  name="skills"
                  options={volunteerSkillsOptions}
                  selected={watchedSkills}
                  onToggle={(value) => toggleArrayValue("skills", value)}
                  error={errors.skills?.message}
                  gridClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                />
                <p className="text-xs text-muted-foreground">
                  Don&apos;t worry if you checked none that match perfectly —
                  training is provided for every role.
                </p>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <CheckboxGroup
                  legend="Which days can you volunteer?"
                  name="availabilityDays"
                  options={volunteerAvailabilityOptions}
                  selected={watchedDays}
                  onToggle={(value) => toggleArrayValue("availabilityDays", value)}
                  error={errors.availabilityDays?.message}
                  gridClass="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <FormLabel htmlFor="availabilityStartTime" required>
                      Available from
                    </FormLabel>
                    <input
                      id="availabilityStartTime"
                      type="time"
                      {...register("availabilityStartTime")}
                      className={inputClass}
                    />
                    <FieldError message={errors.availabilityStartTime?.message} />
                  </div>
                  <div>
                    <FormLabel htmlFor="availabilityEndTime" required>
                      Available until
                    </FormLabel>
                    <input
                      id="availabilityEndTime"
                      type="time"
                      {...register("availabilityEndTime")}
                      className={inputClass}
                    />
                    <FieldError message={errors.availabilityEndTime?.message} />
                  </div>
                </div>

                <IconRadioGroup
                  legend="How much time can you commit?"
                  name="hoursPerWeek"
                  options={volunteerHoursOptions.map((option) => ({
                    value: option,
                    label: option,
                    icon: <Clock className="size-5" aria-hidden="true" />,
                  }))}
                  field={{
                    value: watchedHours,
                    onChange: (v) =>
                      setValue("hoursPerWeek", v, {
                        shouldValidate: true,
                        shouldDirty: true,
                      }),
                  }}
                  error={errors.hoursPerWeek?.message}
                  gridClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <CheckboxGroup
                  legend="Which areas interest you most?"
                  name="interests"
                  options={volunteerInterestsOptions}
                  selected={watchedInterests}
                  onToggle={(value) => toggleArrayValue("interests", value)}
                  error={errors.interests?.message}
                  gridClass="grid-cols-1 sm:grid-cols-2"
                />
              </div>
            )}

            {step === 5 && (
              <div className="space-y-8">
                <div>
                  <FormLabel htmlFor="emergencyName" required>
                    Emergency contact name
                  </FormLabel>
                  <input
                    id="emergencyName"
                    type="text"
                    placeholder="Full name"
                    {...register("emergencyName")}
                    className={inputClass}
                  />
                  <FieldError message={errors.emergencyName?.message} />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <FormLabel htmlFor="emergencyPhone" required>
                      Emergency contact phone
                    </FormLabel>
                    <input
                      id="emergencyPhone"
                      type="tel"
                      placeholder={siteConfig.contact.phonePlaceholder}
                      {...register("emergencyPhone")}
                      className={inputClass}
                    />
                    <FieldError message={errors.emergencyPhone?.message} />
                  </div>
                  <div>
                    <FormLabel htmlFor="emergencyRelation" required>
                      Relationship to you
                    </FormLabel>
                    <input
                      id="emergencyRelation"
                      type="text"
                      placeholder="e.g. Parent, spouse"
                      {...register("emergencyRelation")}
                      className={inputClass}
                    />
                    <FieldError message={errors.emergencyRelation?.message} />
                  </div>
                </div>

                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <PhoneCall className="size-3.5" aria-hidden="true" />
                  We only use this in case of an emergency while you&apos;re
                  volunteering.
                </p>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-8">
                <div>
                  <FormLabel htmlFor="experience">
                    Previous experience{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </FormLabel>
                  <textarea
                    id="experience"
                    rows={6}
                    placeholder="Have you volunteered before? Worked with animals? Let us know anything that helps us place you well..."
                    {...register("experience")}
                    className={textareaClass}
                  />
                  <FieldError message={errors.experience?.message} />
                </div>
              </div>
            )}

            {step === 7 && (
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
                    {...register("ageConfirmed")}
                    className="mt-0.5 size-4 rounded border-input accent-violet-600"
                  />
                  <span className="text-sm text-muted-foreground">
                    I confirm I am at least 16 years old. If I&apos;m under 18,
                    I&apos;ll provide parental consent.
                  </span>
                </label>
                <FieldError message={errors.ageConfirmed?.message} />

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4">
                  <input
                    type="checkbox"
                    {...register("agree")}
                    className="mt-0.5 size-4 rounded border-input accent-violet-600"
                  />
                  <span className="text-sm text-muted-foreground">
                    I agree to PawGuard&apos;s volunteer code of conduct and
                    consent to being contacted about volunteer opportunities.
                  </span>
                </label>
                <FieldError message={errors.agree?.message} />

                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldAlert className="size-3.5" aria-hidden="true" />
                  Your information is stored securely and never shared with
                  third parties.
                </p>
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

              {step < volunteerSteps.length ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-violet-600 px-7 text-sm font-semibold text-white transition-all duration-300 hover:bg-violet-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-violet-500/50"
                >
                  Continue
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={applyMutation.isPending}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-violet-600 px-7 text-sm font-semibold text-white transition-all duration-300 hover:bg-violet-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-violet-500/50 disabled:pointer-events-none disabled:opacity-60"
                >
                  {applyMutation.isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Submitting application...
                    </>
                  ) : (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      Submit Application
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
