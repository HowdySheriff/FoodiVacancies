import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MobileNav } from "@/components/MobileNav";
import { DesktopSidebar } from "@/components/DesktopSidebar";
import { AppHeader } from "@/components/AppHeader";
import { CustomerServiceChat } from "@/components/CustomerServiceChat";
import Dashboard from "@/pages/Dashboard";
import Schedule from "@/pages/Schedule";
import Appointments from "@/pages/Appointments";
import ReportIssue from "@/pages/ReportIssue";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/schedule" component={Schedule} />
      <Route path="/appointments" component={Appointments} />
      <Route path="/report" component={ReportIssue} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="flex h-screen w-full">
            <DesktopSidebar />
            
            <div className="flex flex-col flex-1 overflow-hidden">
              <AppHeader />
              
              <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
                <div className="container max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
                  <Router />
                </div>
              </main>
              
              <MobileNav />
            </div>
          </div>
          <CustomerServiceChat />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
