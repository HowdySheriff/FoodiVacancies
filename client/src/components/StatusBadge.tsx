import { Badge } from "@/components/ui/badge";

type Status = "available" | "limited" | "booked" | "unavailable";

interface StatusBadgeProps {
  status: Status;
}

const statusConfig = {
  available: {
    label: "Available",
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  limited: {
    label: "Limited",
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  booked: {
    label: "Booked",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  unavailable: {
    label: "Unavailable",
    className: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge className={config.className} data-testid={`badge-status-${status}`}>
      {config.label}
    </Badge>
  );
}
