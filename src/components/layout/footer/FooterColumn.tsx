import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FooterColumnProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function FooterColumn({
  title,
  children,
  className,
}: FooterColumnProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40">
        {title}
      </h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}
