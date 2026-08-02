"use client";

/**
 * Register form. Creates an account via `POST /auth/register` using the
 * documented request body (`{ email, password, full_name, phone? }`). On
 * success the user is invited to sign in (register does not issue tokens).
 */

import { useState } from "react";
import Link from "next/link";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, UserPlus } from "lucide-react";
import {
  FieldError,
  FormLabel,
  inputClass,
} from "@/components/ui/form-elements";
import PasswordInput from "@/components/ui/password-input";
import { getErrorMessage, getFieldErrors } from "@/lib/api";
import { applyServerErrors } from "@/lib/auth/field-errors";
import { useAuth } from "@/lib/auth/auth-context";
import { authSubmitButtonClass } from "./constants";
import FormErrorBanner from "./FormErrorBanner";
import { siteConfig } from "@/config/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s().-]{6,}$/;

const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Please enter your full name")
    .max(255, "Please keep your name under 255 characters"),
  email: z.string().regex(emailPattern, "Please enter a valid email address"),
  phone: z
    .string()
    .refine(
      (value) => value === "" || phonePattern.test(value),
      "Please enter a valid phone number"
    ),
  password: z
    .string()
    .min(10, "Please choose a password with at least 10 characters"),
});

type RegisterValues = z.infer<typeof registerSchema>;

const SERVER_FIELD_MAP: Record<string, keyof RegisterValues> = {
  full_name: "fullName",
};

export default function RegisterForm() {
  const { register } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [registered, setRegistered] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema) as unknown as Resolver<RegisterValues>,
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", phone: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    setFormError(null);
    try {
      await register({
        full_name: values.fullName,
        email: values.email,
        phone: values.phone || null,
        password: values.password,
      });
      setRegistered(true);
    } catch (error) {
      // Map 422 field errors to their inputs (e.g. duplicate email surfaces
      // as a server 400 with a message, handled by the banner below).
      const applied = applyServerErrors(
        getFieldErrors(error),
        (field, message) => {
          if (
            field === "fullName" ||
            field === "email" ||
            field === "phone" ||
            field === "password"
          ) {
            setError(field, { type: "server", message }, { shouldFocus: true });
          }
        },
        SERVER_FIELD_MAP
      );
      if (!applied) setFormError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  });

  if (registered) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
            <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
            Account created
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Your PawGuard account is ready. Sign in to get started.
          </p>
        </div>
        <Link href="/login" className={authSubmitButtonClass}>
          Sign in to your account
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <FormErrorBanner message={formError} />

      <div>
        <FormLabel htmlFor="fullName" required>
          Full name
        </FormLabel>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          placeholder="Jane Doe"
          {...registerField("fullName")}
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
          autoComplete="email"
          placeholder="you@example.com"
          {...registerField("email")}
          className={inputClass}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div>
        <FormLabel htmlFor="phone">
          Phone number{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </FormLabel>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder={siteConfig.contact.phonePlaceholder}
          {...registerField("phone")}
          className={inputClass}
        />
        <FieldError message={errors.phone?.message} />
      </div>

      <div>
        <FormLabel htmlFor="password" required>
          Password
        </FormLabel>
        <PasswordInput
          id="password"
          autoComplete="new-password"
          placeholder="Create a password"
          {...registerField("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={authSubmitButtonClass}
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Creating your account…
          </>
        ) : (
          <>
            <UserPlus className="size-4" aria-hidden="true" />
            Create account
          </>
        )}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
