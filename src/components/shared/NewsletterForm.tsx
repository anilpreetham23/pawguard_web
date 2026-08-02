"use client";

import { useState, type FormEvent, useCallback } from "react";
import { Mail, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  compact?: boolean;
  placeholder?: string;
  buttonLabel?: string;
}

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm({
  compact,
  placeholder = "Enter your email address",
  buttonLabel = "Subscribe",
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const resetStatus = useCallback(() => {
    if (status === "error") setStatus("idle");
  }, [status]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setStatus("error");
      setErrorMessage("Email address is required");
      return;
    }

    if (!validateEmail(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-center gap-2 text-emerald-600",
          compact && "text-sm"
        )}
        role="status"
      >
        <CheckCircle className="size-5 shrink-0" />
        <span className="font-medium">Thank you for subscribing!</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex gap-3",
        compact ? "flex-col" : "flex-col sm:flex-row",
        status === "error" && "flex-wrap"
      )}
      noValidate
    >
      <div className={cn("relative", compact ? "w-full" : "flex-1")}>
        <Mail
          className={cn(
            "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
            compact ? "size-3.5" : "size-4"
          )}
          aria-hidden="true"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            resetStatus();
          }}
          placeholder={placeholder}
          aria-label="Email address"
          disabled={status === "loading"}
          className={cn(
            "w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm transition-colors",
            "placeholder:text-muted-foreground",
            "focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50",
            "disabled:cursor-not-allowed disabled:opacity-50",
            compact ? "h-9 text-xs" : "h-11"
          )}
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className={cn(
          "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-all",
          "bg-primary text-primary-foreground hover:bg-primary/80",
          "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          "disabled:pointer-events-none disabled:opacity-50",
          compact ? "h-9 px-4 text-xs" : "h-11 px-6 text-sm"
        )}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Subscribing...</span>
          </>
        ) : (
          buttonLabel
        )}
      </button>
      {status === "error" && errorMessage && (
        <p
          className="flex w-full items-center gap-1.5 text-sm text-destructive"
          role="alert"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </p>
      )}
    </form>
  );
}
