import { IssueReportForm } from "@/components/IssueReportForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

// TODO: Remove mock data
const mockRecentIssues = [
  {
    id: "1",
    category: "Missed Collection",
    date: "Oct 1, 2025",
    status: "In Progress",
  },
  {
    id: "2",
    category: "Access Problem",
    date: "Sep 25, 2025",
    status: "Resolved",
  },
];

export default function ReportIssue() {
  return (
    <div className="space-y-6" data-testid="page-report-issue">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Report Issue</h2>
        <p className="text-muted-foreground">Submit issues with your collection service</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IssueReportForm />

        <Card data-testid="card-recent-issues">
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockRecentIssues.map((issue) => (
              <div
                key={issue.id}
                className="p-4 border rounded-md space-y-2"
                data-testid={`card-issue-${issue.id}`}
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium" data-testid={`text-issue-category-${issue.id}`}>
                      {issue.category}
                    </p>
                    <p className="text-sm text-muted-foreground">{issue.date}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      issue.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                        : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    }`}
                  >
                    {issue.status}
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
