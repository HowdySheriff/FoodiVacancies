import { DashboardCard } from "@/components/DashboardCard";
import { PowerBIEmbed } from "@/components/PowerBIEmbed";
import { Calendar, CheckCircle, Clock, AlertTriangle } from "lucide-react";

// TODO: Remove mock data
export default function Dashboard() {
  return (
    <div className="space-y-6" data-testid="page-dashboard">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Dashboard</h2>
        <p className="text-muted-foreground">Overview of your collection schedule and activities</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Available Slots"
          value={12}
          subtitle="This month"
          icon={Calendar}
          iconColor="text-green-600"
        />
        <DashboardCard
          title="Upcoming Collections"
          value={3}
          subtitle="Next 7 days"
          icon={Clock}
          iconColor="text-blue-600"
        />
        <DashboardCard
          title="Completed"
          value={8}
          subtitle="This month"
          icon={CheckCircle}
          iconColor="text-primary"
        />
        <DashboardCard
          title="Reported Issues"
          value={2}
          subtitle="Pending resolution"
          icon={AlertTriangle}
          iconColor="text-yellow-600"
        />
      </div>

      <PowerBIEmbed />
    </div>
  );
}
