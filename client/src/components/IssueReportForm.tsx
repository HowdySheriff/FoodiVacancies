import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const issueSchema = z.object({
  category: z.string().min(1, "Please select a category"),
  description: z.string().min(10, "Please provide at least 10 characters"),
  location: z.string().min(1, "Please enter the organisation name"),
  urgency: z.enum(["low", "medium", "high"]),
});

type IssueFormData = z.infer<typeof issueSchema>;

// TODO: Remove mock data
const mockCategories = [
  "Missed Collection",
  "No Food on Arrival",
  "Collected by Someone Else",
  "Incorrect Items",
  "Food Quality Issue",
  "Schedule Conflict",
  "Access Problem",
  "Other",
];

export function IssueReportForm() {
  const { toast } = useToast();
  
  const form = useForm<IssueFormData>({
    resolver: zodResolver(issueSchema),
    defaultValues: {
      category: "",
      description: "",
      location: "",
      urgency: "medium",
    },
  });

  const onSubmit = (data: IssueFormData) => {
    console.log("Issue report:", data);
    toast({
      title: "Issue Reported",
      description: "Your collection issue has been submitted successfully.",
    });
    form.reset();
  };

  return (
    <Card data-testid="card-issue-form">
      <CardHeader>
        <CardTitle>Report Collection Issue</CardTitle>
        <CardDescription>Let us know about any problems with your surplus food collection</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Issue Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-issue-category">
                        <SelectValue placeholder="Select issue type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {mockCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the issue in detail..."
                      className="resize-none min-h-32"
                      {...field}
                      data-testid="textarea-issue-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Organisation Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter organisation name"
                      {...field}
                      data-testid="input-issue-location"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="urgency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Urgency Level</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex flex-col space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="low" id="low" data-testid="radio-urgency-low" />
                        <label htmlFor="low" className="text-sm font-normal cursor-pointer">
                          Low - Can wait a few days
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="medium" id="medium" data-testid="radio-urgency-medium" />
                        <label htmlFor="medium" className="text-sm font-normal cursor-pointer">
                          Medium - Should be addressed soon
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="high" id="high" data-testid="radio-urgency-high" />
                        <label htmlFor="high" className="text-sm font-normal cursor-pointer">
                          High - Requires immediate attention
                        </label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" data-testid="button-submit-issue">
              <AlertCircle className="mr-2 h-4 w-4" />
              Submit Issue Report
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
