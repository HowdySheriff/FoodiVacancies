import { AppointmentForm } from "@/components/AppointmentForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, User } from "lucide-react";

// TODO: Remove mock data
const mockAppointments = [
  {
    id: "1",
    date: "Oct 15, 2025",
    time: "10:00 AM",
    coordinator: "Sarah Johnson",
    status: "confirmed",
  },
  {
    id: "2",
    date: "Sep 28, 2025",
    time: "02:00 PM",
    coordinator: "Michael Chen",
    status: "completed",
  },
];

export default function Appointments() {
  return (
    <div className="space-y-6" data-testid="page-appointments">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Appointments</h2>
        <p className="text-muted-foreground">Book and manage meetings with your coordinators</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AppointmentForm />

        <Card data-testid="card-appointment-history">
          <CardHeader>
            <CardTitle>Appointment History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-4 border rounded-md space-y-2"
                data-testid={`card-appointment-${apt.id}`}
              >
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span data-testid={`text-appointment-date-${apt.id}`}>{apt.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{apt.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>{apt.coordinator}</span>
                </div>
                <div className="pt-2">
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs ${
                      apt.status === "confirmed"
                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400"
                    }`}
                  >
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
