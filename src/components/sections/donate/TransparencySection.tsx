import { Activity, FileCheck, PieChart, ShieldCheck } from "lucide-react";
import Container from "@/components/layout/container";
import { transparencyItems } from "@/constants/donate";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PieChart,
  FileCheck,
  Activity,
};

export default function TransparencySection() {
  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Radical Transparency
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Where Every Dollar Goes
          </h2>
          <p className="mt-4 text-muted-foreground">
            We publish how every donation is spent. No fine print, no surprises
            — just honest impact reporting.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {transparencyItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-2xl border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
                </div>
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <p className="text-5xl font-extrabold tracking-tight text-emerald-700">
            96%
          </p>
          <p className="mt-2 text-lg font-semibold text-emerald-900">
            of every donation goes directly to animal programs
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-emerald-800/80">
            The remaining 4% covers essential operations like payment
            processing, secure storage, and community outreach — kept lean so
            your generosity does the most good possible.
          </p>
        </div>
      </Container>
    </section>
  );
}
