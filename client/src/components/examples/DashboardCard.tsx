import { DashboardCard } from "../DashboardCard";
import { Calendar } from "lucide-react";

export default function DashboardCardExample() {
  return (
    <div className="p-8">
      <DashboardCard
        title="Available Slots"
        value={12}
        subtitle="This month"
        icon={Calendar}
        iconColor="text-green-600"
      />
    </div>
  );
}
