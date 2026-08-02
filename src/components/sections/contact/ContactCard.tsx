import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { toneClasses } from "@/components/sections/contact/tones";
import { cn } from "@/lib/utils";
import type { ContactInfoItem } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Phone,
  Mail,
  MapPin,
  Clock,
};

interface ContactCardProps {
  item: ContactInfoItem;
}

export default function ContactCard({ item }: ContactCardProps) {
  const Icon = iconMap[item.icon];
  const content = (
    <>
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl",
            toneClasses[item.tone] ?? "bg-muted text-muted-foreground"
          )}
        >
          {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
        </span>
        {item.href && (
          <ArrowUpRight
            className="size-4 text-muted-foreground/50 transition-colors group-hover:text-cyan-600"
            aria-hidden="true"
          />
        )}
      </div>
      <h3 className="mt-4 font-semibold">{item.label}</h3>
      <p className="mt-1.5 text-sm font-medium text-foreground">{item.value}</p>
      {item.subValue && (
        <p className="mt-1 text-sm text-muted-foreground">{item.subValue}</p>
      )}
    </>
  );

  const className =
    "group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

  if (item.href) {
    return (
      <a
        href={item.href}
        className={cn(className, "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50")}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
