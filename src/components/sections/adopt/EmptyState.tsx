import EmptyState from "@/components/shared/EmptyState";

interface EmptyStateProps {
  onReset: () => void;
}

export default function EmptyStateComponent({ onReset }: EmptyStateProps) {
  return (
    <EmptyState
      title="No pets found"
      description="We couldn't find any pets matching your current filters. Try adjusting your search or clearing the filters to see more companions."
      actionLabel="Clear All Filters"
      onAction={onReset}
    />
  );
}
