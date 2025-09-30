import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useState } from "react";

interface PowerBIEmbedProps {
  reportUrl?: string;
  title?: string;
}

export function PowerBIEmbed({ reportUrl, title = "Available Collection Slots by Retailer" }: PowerBIEmbedProps) {
  const [isLoading, setIsLoading] = useState(true);

  // TODO: Remove mock functionality - replace with actual Power BI embed URL
  const mockReportUrl = reportUrl || "about:blank";

  return (
    <Card data-testid="card-powerbi-embed">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted rounded-md">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          <iframe
            src={mockReportUrl}
            className="w-full h-full rounded-md border"
            onLoad={() => setIsLoading(false)}
            title={title}
            data-testid="iframe-powerbi"
          />
          {mockReportUrl === "about:blank" && !isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted/50 rounded-md">
              <p className="text-sm text-muted-foreground">Power BI Report will appear here</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
