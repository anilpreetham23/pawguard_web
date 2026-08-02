import type { CtaContent, NewsletterContent } from "@/types";

export const ctaContent: CtaContent = {
  heading: "Ready to Make a Difference?",
  description:
    "Join thousands of pet lovers who have found their furry companions through PawGuard. Your new best friend is just a click away.",
  primaryButton: { label: "Adopt a Pet", href: "/adopt" },
  secondaryButton: { label: "Become a Volunteer", href: "/volunteer" },
};

export const newsletterContent: NewsletterContent = {
  heading: "Stay Updated",
  description:
    "Get the latest pet adoption stories, rescue tips, and community updates delivered straight to your inbox.",
  placeholder: "Enter your email address",
  buttonLabel: "Subscribe",
};
