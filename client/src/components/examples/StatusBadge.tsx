import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="p-8 space-y-4">
      <div className="flex flex-wrap gap-2">
        <StatusBadge status="available" />
        <StatusBadge status="limited" />
        <StatusBadge status="booked" />
        <StatusBadge status="unavailable" />
      </div>
    </div>
  );
}
