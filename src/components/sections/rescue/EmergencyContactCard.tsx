import { PhoneCall } from "lucide-react";
import { emergencyContacts } from "@/constants/rescue";

export default function EmergencyContactCard() {
  const hotline = emergencyContacts[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-red-200 bg-red-50">
      <div className="px-6 pt-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-red-700">
          <span className="relative flex size-3">
            <span
              aria-hidden="true"
              className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"
            />
            <span
              aria-hidden="true"
              className="relative inline-flex size-3 rounded-full bg-red-600"
            />
          </span>
          Emergency Contact
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-red-800/80">
          Something changed on scene? Call our dispatch team immediately.
        </p>
      </div>
      <a
        href={`tel:${hotline.number.replace(/[^+\d]/g, "")}`}
        className="mt-4 flex items-center justify-center gap-2 bg-red-600 px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-red-400/60"
      >
        <PhoneCall className="size-5" aria-hidden="true" />
        {hotline.number}
      </a>
    </div>
  );
}
