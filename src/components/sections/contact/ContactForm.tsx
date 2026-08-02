"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  Loader2,
  Lock,
  Send,
} from "lucide-react";
import AttachmentUpload from "@/components/sections/contact/AttachmentUpload";
import DepartmentSelector from "@/components/sections/contact/DepartmentSelector";
import {
  FieldError,
  FormLabel,
  inputClass,
  textareaClass,
} from "@/components/sections/contact/form-elements";
import { contactDepartments } from "@/constants/contact";
import { cn } from "@/lib/utils";
import type { ContactDepartment, ContactFormData } from "@/types";
import { siteConfig } from "@/config/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s().-]{7,16}$/;

/**
 * The general-inquiry contact form has no matching public backend endpoint.
 * The only public feedback endpoint (`POST /grievance/feedback`) is a
 * rating-based payload and cannot carry the form's name/email/subject/
 * department/message fields, so submission stays a client-side simulation
 * (documented in the implementation report).
 */
const simulateContactSubmission = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return {
    referenceNumber: `CTK-${Math.floor(100000 + Math.random() * 900000)}`,
    submittedAt: new Date().toISOString(),
    expectedResponseTime: "24 hours",
  };
};

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().regex(emailPattern, "Please enter a valid email address"),
  phone: z.string().refine(
    (value) => value === "" || phonePattern.test(value),
    "Please enter a valid phone number"
  ),
  subject: z.string().min(3, "Please add a short subject"),
  department: z
    .string()
    .min(1, "Please choose a department"),
  message: z
    .string()
    .min(20, "Please add more detail (at least 20 characters)"),
  attachments: z.array(z.string()).max(3, "You can attach up to 3 files"),
  consent: z
    .boolean()
    .refine((val) => val === true, "Please confirm before submitting"),
});

export default function ContactForm() {
  const router = useRouter();
  const [attachments, setAttachments] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema) as unknown as Resolver<ContactFormData>,
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      department: "",
      message: "",
      attachments: [],
      consent: false,
    },
  });

  const onSubmit = handleSubmit(async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await simulateContactSubmission();
      router.push(`/contact/success?ref=${result.referenceNumber}`);
    } catch {
      setSubmitError(
        "Something went wrong while sending your message. Please try again."
      );
      setSubmitting(false);
    }
  });

  return (
    <div
      id="contact-form"
      className="scroll-mt-24 rounded-2xl border bg-card p-6 shadow-sm md:p-10"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Send Us a Message
        </h2>
        <p className="mt-2 text-muted-foreground">
          Fill in the form and our team will get back to you within{" "}
          <span className="font-medium text-foreground">24 hours</span>.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-8">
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

        <div className="grid gap-6 sm:grid-cols-2">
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
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <FormLabel htmlFor="phone">
              Phone number{" "}
              <span className="font-normal text-muted-foreground">(optional)</span>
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
          <div>
            <FormLabel htmlFor="subject" required>
              Subject
            </FormLabel>
            <input
              id="subject"
              type="text"
              placeholder="What is your message about?"
              {...register("subject")}
              className={inputClass}
            />
            <FieldError message={errors.subject?.message} />
          </div>
        </div>

        <DepartmentSelector
          id="department"
          legend="Department"
          options={contactDepartments}
          value={getValues("department") as ContactDepartment | ""}
          onChange={(value) =>
            setValue("department", value, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          error={errors.department?.message}
          required
        />

        <div>
          <FormLabel htmlFor="message" required>
            Your message
          </FormLabel>
          <textarea
            id="message"
            rows={6}
            placeholder="Tell us how we can help — include any details that will help our team assist you faster..."
            {...register("message")}
            className={textareaClass}
          />
          <FieldError message={errors.message?.message} />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">
            Attachments{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </p>
          <AttachmentUpload
            files={attachments}
            onChange={setAttachments}
            error={errors.attachments?.message}
          />
        </div>

        <div className="space-y-5">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4 transition-colors hover:border-cyan-400/40">
            <input
              type="checkbox"
              {...register("consent")}
              className="mt-0.5 size-4 rounded border-input accent-cyan-600"
            />
            <span className="text-sm text-muted-foreground">
              I consent to PawGuard storing my details and contacting me about
              my inquiry. I understand my information is never shared with third
              parties.
            </span>
          </label>
          <FieldError message={errors.consent?.message} />
        </div>

        <div className="flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="size-3.5" aria-hidden="true" />
            Your information is kept private and secure.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className={cn(
              "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cyan-500 px-8 text-sm font-semibold text-white",
              "transition-all duration-300 hover:bg-cyan-400 active:scale-[0.98]",
              "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-cyan-400/50",
              "disabled:pointer-events-none disabled:opacity-60"
            )}
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Sending message...
              </>
            ) : (
              <>
                <Send className="size-4" aria-hidden="true" />
                Send Message
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
