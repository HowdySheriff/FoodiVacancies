import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Thermometer, Clock, AlertTriangle } from "lucide-react";

export default function FoodSafety() {
  return (
    <div className="space-y-6" data-testid="page-food-safety">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Food Safety Guidelines</h2>
        <p className="text-muted-foreground">Essential food safety information for surplus food collections</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card data-testid="card-temperature">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Temperature Control
            </CardTitle>
            <CardDescription>Proper temperature management</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <p className="font-medium text-sm">Cold Food</p>
              <p className="text-sm text-muted-foreground">Keep below 5°C (41°F)</p>
            </div>
            <div className="space-y-1">
              <p className="font-medium text-sm">Hot Food</p>
              <p className="text-sm text-muted-foreground">Keep above 63°C (145°F)</p>
            </div>
            <div className="space-y-1">
              <p className="font-medium text-sm">Danger Zone</p>
              <p className="text-sm text-muted-foreground">Avoid 5°C - 63°C for extended periods</p>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-storage">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-600 dark:text-green-400" />
              Storage Times
            </CardTitle>
            <CardDescription>Maximum storage duration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <p className="font-medium text-sm">Fresh Produce</p>
              <p className="text-sm text-muted-foreground">Use within 3-5 days</p>
            </div>
            <div className="space-y-1">
              <p className="font-medium text-sm">Dairy Products</p>
              <p className="text-sm text-muted-foreground">Check use-by dates carefully</p>
            </div>
            <div className="space-y-1">
              <p className="font-medium text-sm">Prepared Foods</p>
              <p className="text-sm text-muted-foreground">Consume within 24-48 hours</p>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-hygiene">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              Hygiene Practices
            </CardTitle>
            <CardDescription>Maintain food safety standards</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Wash hands thoroughly before handling food</li>
              <li>Use clean containers and utensils</li>
              <li>Separate raw and cooked foods</li>
              <li>Clean and sanitize work surfaces</li>
              <li>Check packaging integrity</li>
            </ul>
          </CardContent>
        </Card>

        <Card data-testid="card-alerts">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              Warning Signs
            </CardTitle>
            <CardDescription>When to reject food items</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Unusual smell or appearance</li>
              <li>Damaged or swollen packaging</li>
              <li>Expired use-by dates</li>
              <li>Signs of pest contamination</li>
              <li>Temperature abuse indicators</li>
              <li>Visible mold or discoloration</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card data-testid="card-resources">
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
          <CardDescription>Learn more about food safety</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            For detailed food safety guidelines and training materials, please refer to FareShare's 
            food safety handbook or contact your regional coordinator.
          </p>
          <p className="text-sm text-muted-foreground">
            Always follow local health and safety regulations when handling and distributing surplus food.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
