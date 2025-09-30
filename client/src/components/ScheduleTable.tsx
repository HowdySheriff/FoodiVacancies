import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";

interface ScheduleItem {
  id: string;
  date: string;
  time: string;
  type: string;
  status: "available" | "limited" | "booked" | "unavailable";
}

// TODO: Remove mock data
const mockScheduleData: ScheduleItem[] = [
  { id: "1", date: "Oct 5, 2025", time: "06:00 PM", type: "Tesco", status: "available" },
  { id: "2", date: "Oct 6, 2025", time: "09:00 PM", type: "Nandos", status: "limited" },
  { id: "3", date: "Oct 7, 2025", time: "07:30 PM", type: "Waitrose", status: "available" },
  { id: "4", date: "Oct 8, 2025", time: "08:00 PM", type: "KFC", status: "booked" },
  { id: "5", date: "Oct 9, 2025", time: "06:30 PM", type: "Asda", status: "available" },
  { id: "6", date: "Oct 10, 2025", time: "05:00 PM", type: "Booker", status: "limited" },
];

export function ScheduleTable() {
  return (
    <Card data-testid="card-schedule-table">
      <CardHeader>
        <CardTitle>Upcoming Surplus Food Collections</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Mobile: Card layout */}
        <div className="space-y-4 md:hidden">
          {mockScheduleData.map((item) => (
            <div
              key={item.id}
              className="p-4 border rounded-md space-y-2"
              data-testid={`card-schedule-${item.id}`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium" data-testid={`text-schedule-date-${item.id}`}>{item.date}</p>
                  <p className="text-sm text-muted-foreground">{item.time}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>
              <p className="text-sm" data-testid={`text-schedule-type-${item.id}`}>{item.type}</p>
            </div>
          ))}
        </div>

        {/* Desktop: Table layout */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-sm">Date</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Time</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Retailer</th>
                <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockScheduleData.map((item, index) => (
                <tr
                  key={item.id}
                  className={`border-b hover-elevate ${index % 2 === 0 ? "bg-muted/30" : ""}`}
                  data-testid={`row-schedule-${item.id}`}
                >
                  <td className="py-3 px-4" data-testid={`text-schedule-date-${item.id}`}>{item.date}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{item.time}</td>
                  <td className="py-3 px-4" data-testid={`text-schedule-type-${item.id}`}>{item.type}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
