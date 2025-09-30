import { ScheduleTable } from "@/components/ScheduleTable";

export default function Schedule() {
  return (
    <div className="space-y-6" data-testid="page-schedule">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Collection Schedule</h2>
        <p className="text-muted-foreground">View your upcoming surplus food collection slots from retailers</p>
      </div>

      <ScheduleTable />
    </div>
  );
}
