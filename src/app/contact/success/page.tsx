import type { Metadata } from "next";
import ContactSuccess from "@/components/sections/contact/ContactSuccess";
import { isValidContactReference } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Message Sent",
  description:
    "Your message to PawGuard has been sent. Keep an eye on your inbox for a reply from our team.",
};

interface ContactSuccessPageProps {
  searchParams: Promise<{ ref?: string }>;
}

export default async function ContactSuccessPage({
  searchParams,
}: ContactSuccessPageProps) {
  const { ref } = await searchParams;
  const referenceNumber =
    ref && isValidContactReference(ref) ? ref : "CTK-000000";

  return (
    <>
      <ContactSuccess referenceNumber={referenceNumber} />
    </>
  );
}
