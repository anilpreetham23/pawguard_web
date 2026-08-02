"use client";

/**
 * Login form. Implements the documented backend login flow:
 *
 * 1. `POST /auth/login` with email + password (device context attached).
 * 2. If the account has MFA enabled the response is `{ mfa_required, pre_auth_token }`
 *    and this form switches to a code step that calls `POST /auth/mfa/verify`.
 * 3. Otherwise the session is established and the auth guard redirects the
 *    user to their destination.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Loader2, LogIn, ShieldCheck } from "lucide-react";
import {
  FieldError,
  FormLabel,
  inputClass,
} from "@/components/ui/form-elements";
import PasswordInput from "@/components/ui/password-input";
import { ApiError, getErrorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth/auth-context";
import { cn } from "@/lib/utils";
import { authSubmitButtonClass } from "./constants";
import FormErrorBanner from "./FormErrorBanner";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const credentialsSchema = z.object({
  email: z.string().regex(emailPattern, "Please enter a valid email address"),
  password: z.string().min(1, "Please enter your password"),
});

type Credentials = z.infer<typeof credentialsSchema>;

export default function LoginForm() {
  const { login, verifyMfa, resetMfa, isMfaRequired } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [code, setCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const codeInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Credentials>({
    resolver: zodResolver(credentialsSchema) as unknown as Resolver<Credentials>,
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (isMfaRequired) codeInputRef.current?.focus();
  }, [isMfaRequired]);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    setFormError(null);
    try {
      await login(values);
      // When the account requires MFA the context stores a pre-auth token and
      // this form switches to the code step — nothing to surface here.
    } catch (error) {
      setFormError(
        error instanceof ApiError && error.isUnauthorized
          ? "Invalid email or password. Please try again."
          : getErrorMessage(error)
      );
    } finally {
      setSubmitting(false);
    }
  });

  const handleVerifyMfa = async () => {
    if (code.length !== 6) {
      setFormError("Please enter the 6-digit code.");
      return;
    }
    setVerifying(true);
    setFormError(null);
    try {
      await verifyMfa(code);
    } catch (error) {
      setFormError(
        getErrorMessage(error, "That code didn't work. Please check and try again.")
      );
    } finally {
      setVerifying(false);
    }
  };

  if (isMfaRequired) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <p className="flex items-center gap-2 text-sm font-medium">
            <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
            Two-factor authentication
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter the 6-digit code from your authenticator app to finish signing
            in.
          </p>
        </div>

        <FormErrorBanner message={formError} />

        <div>
          <FormLabel htmlFor="mfa-code" required>
            Authentication code
          </FormLabel>
          <input
            id="mfa-code"
            ref={codeInputRef}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(event) => {
              const digits = event.target.value.replace(/\D/g, "").slice(0, 6);
              setCode(digits);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") void handleVerifyMfa();
            }}
            placeholder="000000"
            className={cn(inputClass, "text-center text-lg tracking-[0.4em]")}
          />
        </div>

        <button
          type="button"
          onClick={() => void handleVerifyMfa()}
          disabled={verifying || code.length !== 6}
          className={authSubmitButtonClass}
        >
          {verifying ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Verifying…
            </>
          ) : (
            <>
              <ShieldCheck className="size-4" aria-hidden="true" />
              Verify &amp; sign in
            </>
          )}
        </button>

        <button
          type="button"
          onClick={resetMfa}
          disabled={verifying}
          className="inline-flex w-full items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to sign in
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <FormErrorBanner message={formError} />

      <div>
        <FormLabel htmlFor="email" required>
          Email address
        </FormLabel>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email")}
          className={inputClass}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div>
        <FormLabel htmlFor="password" required>
          Password
        </FormLabel>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          placeholder="Your password"
          {...register("password")}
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
            Signing in…
          </>
        ) : (
          <>
            <LogIn className="size-4" aria-hidden="true" />
            Sign in
          </>
        )}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:underline"
        >
          Create one
        </Link>
      </p>
    </form>
  );
}
