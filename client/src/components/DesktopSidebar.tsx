import { Calendar, Home, MessageSquare, LayoutDashboard } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/schedule", label: "Schedule", icon: Calendar },
  { path: "/appointments", label: "Appointments", icon: Home },
  { path: "/report", label: "Report Issue", icon: MessageSquare },
];

export function DesktopSidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-sidebar border-r" data-testid="sidebar-desktop">
      <div className="p-6">
        <h2 className="text-xl font-bold" data-testid="text-sidebar-title">FareShare Go</h2>
        <p className="text-sm text-muted-foreground">Surplus Food Collections</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className="w-full justify-start"
                data-testid={`link-sidebar-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
