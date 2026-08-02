import {
  CheckCircle2,
  Clock,
  Home,
  MailPlus,
  PartyPopper,
} from "lucide-react";
import Link from "next/link";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ContactSuccessProps {
  referenceNumber: string;
  expectedResponseTime?: string;
}

export default function ContactSuccess({
  referenceNumber,
  expectedResponseTime = "24 hours",
}: ContactSuccessProps) {
  return (
    <section className="relative overflow-hidden bg-[#0b1518] py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.18),transparent_60%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-2xl text-center">
          <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-cyan-500 text-white shadow-2xl shadow-cyan-500/40">
            <CheckCircle2 className="size-10" aria-hidden="true" />
          </div>

          <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <PartyPopper className="size-4" aria-hidden="true" />
            Message Received
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            Thanks for reaching out!
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/60">
            Your message is on its way to the right team. We&apos;ll get back
            to you shortly — keep an eye on your inbox.
          </p>

          <div className="mx-auto mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 backdrop-blur-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-white/50">
                Reference Number
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tracking-widest text-cyan-300">
                {referenceNumber}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 backdrop-blur-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-white/50">
                Response Time
              </p>
              <p className="mt-1 flex items-center justify-center gap-1.5 text-lg font-bold text-white">
                <Clock className="size-4 text-cyan-300" aria-hidden="true" />
                {expectedResponseTime}
              </p>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-white/50">
            Tip: Save your reference number above. You&apos;ll need it if you
            follow up with us about this request.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:w-auto"
              )}
            >
              <Home className="mr-2 size-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "w-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto",
                })
              )}
            >
              <MailPlus className="mr-2 size-4" aria-hidden="true" />
              Send Another Message
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
