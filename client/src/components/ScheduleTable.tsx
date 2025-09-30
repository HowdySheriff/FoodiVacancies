import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";

interface ScheduleItem {
  id: string;
  date: string;
  time: string;
  type: string;
  status: "available" | "limited" | "booked" | "unavailable";
  region: string;
  localAuthority: string;
  address: string;
}

interface ScheduleTableProps {
  region: string;
  localAuthority: string;
}

// TODO: Remove mock data
const mockScheduleData: ScheduleItem[] = [
  { id: "1", date: "Oct 5, 2025", time: "06:00 PM", type: "Tesco", status: "available", region: "Scotland", localAuthority: "Glasgow City", address: "123 High Street" },
  { id: "2", date: "Oct 6, 2025", time: "09:00 PM", type: "Nandos", status: "limited", region: "North East", localAuthority: "Newcastle upon Tyne", address: "45 Main Road" },
  { id: "3", date: "Oct 7, 2025", time: "07:30 PM", type: "Waitrose", status: "available", region: "North Yorkshire", localAuthority: "York", address: "78 Market Street" },
  { id: "4", date: "Oct 8, 2025", time: "08:00 PM", type: "KFC", status: "booked", region: "Lancashire and Cumbria", localAuthority: "Blackpool", address: "56 Promenade" },
  { id: "5", date: "Oct 9, 2025", time: "06:30 PM", type: "Asda", status: "available", region: "Northern Ireland", localAuthority: "Belfast", address: "12 Queen Street" },
  { id: "6", date: "Oct 10, 2025", time: "05:00 PM", type: "Booker", status: "limited", region: "Scotland", localAuthority: "City of Edinburgh", address: "90 Royal Mile" },
  { id: "7", date: "Oct 11, 2025", time: "06:00 PM", type: "Tesco", status: "available", region: "North East", localAuthority: "Sunderland", address: "34 City Center" },
  { id: "8", date: "Oct 12, 2025", time: "07:00 PM", type: "Waitrose", status: "available", region: "Lancashire and Cumbria", localAuthority: "Lancaster", address: "67 Castle Hill" },
];

export function ScheduleTable({ region, localAuthority }: ScheduleTableProps) {
  const filteredData = mockScheduleData.filter(item => {
    if (!region) return true;
    if (region && !localAuthority) return item.region === region;
    if (localAuthority === "all") return item.region === region;
    return item.region === region && item.localAuthority === localAuthority;
  });
  return (
    <Card data-testid="card-schedule-table">
      <CardHeader>
        <CardTitle>Upcoming Surplus Food Collections</CardTitle>
      </CardHeader>
      <CardContent>
        {filteredData.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No collections found for the selected location.</p>
            <p className="text-sm mt-2">Try selecting a different region or local authority.</p>
          </div>
        ) : (
          <>
            {/* Mobile: Card layout */}
            <div className="space-y-4 md:hidden">
              {filteredData.map((item) => (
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
                  <p className="text-sm font-medium" data-testid={`text-schedule-type-${item.id}`}>{item.type}</p>
                  <p className="text-xs text-muted-foreground">{item.address}</p>
                  <p className="text-xs text-muted-foreground">{item.localAuthority}</p>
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
                    <th className="text-left py-3 px-4 font-medium text-sm">Location</th>
                    <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr
                      key={item.id}
                      className={`border-b hover-elevate ${index % 2 === 0 ? "bg-muted/30" : ""}`}
                      data-testid={`row-schedule-${item.id}`}
                    >
                      <td className="py-3 px-4" data-testid={`text-schedule-date-${item.id}`}>{item.date}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{item.time}</td>
                      <td className="py-3 px-4" data-testid={`text-schedule-type-${item.id}`}>{item.type}</td>
                      <td className="py-3 px-4 text-sm">
                        <div>{item.address}</div>
                        <div className="text-xs text-muted-foreground">{item.localAuthority}</div>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
