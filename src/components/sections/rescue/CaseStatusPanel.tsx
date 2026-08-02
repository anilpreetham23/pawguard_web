import { FileText, ShieldAlert, Activity } from "lucide-react";
import CaseStatusBadge, {
  getStatusBadgeTone,
} from "@/components/sections/rescue/CaseStatusBadge";
import PriorityBadge, {
  getPriorityBadgeTone,
} from "@/components/sections/rescue/PriorityBadge";
import { priorityLabels, statusLabels } from "@/constants/rescue";
import type { RescueCase } from "@/types";

interface CaseStatusPanelProps {
  rescueCase: RescueCase;
}

export default function CaseStatusPanel({ rescueCase }: CaseStatusPanelProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Case Status
      </h2>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CaseStatusBadge
          label={statusLabels[rescueCase.status]}
          tone={getStatusBadgeTone(rescueCase.status)}
        />
        <PriorityBadge
          label={priorityLabels[rescueCase.priority]}
          tone={getPriorityBadgeTone(rescueCase.priority)}
        />
      </div>

      <dl className="mt-5 space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted-foreground">Case Number</dt>
            <dd className="mt-0.5 font-semibold">{rescueCase.caseNumber}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted-foreground">Priority</dt>
            <dd className="mt-0.5 font-semibold">
              {priorityLabels[rescueCase.priority]} —{" "}
              {rescueCase.priority === "critical"
                ? "Act now"
                : rescueCase.priority === "high"
                  ? "Within hours"
                  : rescueCase.priority === "medium"
                    ? "Within 24 hours"
                    : "Routine"}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Activity className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted-foreground">Stage</dt>
            <dd className="mt-0.5 font-semibold">
              {rescueCase.status === "reported"
                ? "Waiting to be verified"
                : rescueCase.status === "verified"
                  ? "Verified — awaiting dispatch"
                  : rescueCase.status === "dispatched"
                    ? "Responder on the way"
                    : rescueCase.status === "located"
                      ? "Animal located at the scene"
                      : rescueCase.status === "rescued"
                        ? "Animal is safe"
                        : rescueCase.status === "admitted"
                          ? "Animal admitted to care"
                          : "Request closed"}
            </dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
